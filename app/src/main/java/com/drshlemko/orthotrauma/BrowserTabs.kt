package com.drshlemko.orthotrauma

/** Entries describe documents, never a live View, Context, or saved-state parcel. */
internal data class BrowserTab(val id: Int, val url: String, val title: String, val scrollY: Int = 0)

internal class BrowserTabs private constructor(
    val entries: List<BrowserTab>, val activeId: Int, private val nextId: Int
) {
    constructor() : this(emptyList(), 0, 1)
    companion object { const val LIMIT = 12 }

    val current get() = entries.find { it.id == activeId }
    val full get() = entries.size >= LIMIT

    /** A fresh navigation gets a new identity so stale WebView callbacks cannot rewrite the new tab. */
    fun open(url: String, newTab: Boolean): BrowserTabs {
        if (!BrowserPolicy.embedded(url) || (newTab && full)) return this
        val tab = BrowserTab(nextId, url, url)
        val next = if (newTab || current == null) entries + tab
            else entries.map { if (it.id == activeId) tab else it }
        return BrowserTabs(next, tab.id, nextId + 1)
    }

    fun select(id: Int): BrowserTabs =
        if (activeId == id || entries.none { it.id == id }) this else BrowserTabs(entries, id, nextId)

    fun update(id: Int, url: String, title: String?, scrollY: Int): BrowserTabs {
        if (id != activeId || !BrowserPolicy.embedded(url)) return this
        val tab = current ?: return this
        val item = tab.copy(url = url, title = title?.takeIf { it.isNotBlank() }?.take(256) ?: url,
            scrollY = scrollY.coerceAtLeast(0))
        if (tab == item) return this
        return BrowserTabs(entries.map { if (it.id == id) item else it }, id, nextId)
    }

    fun close(id: Int): BrowserTabs {
        val index = entries.indexOfFirst { it.id == id }
        if (index == -1) return this
        val next = entries.filterNot { it.id == id }
        val selected = if (activeId != id) activeId else
            next.getOrNull(index)?.id ?: next.lastOrNull()?.id ?: 0
        return BrowserTabs(next, selected, nextId)
    }

    fun clear() = BrowserTabs(emptyList(), 0, nextId)
}
