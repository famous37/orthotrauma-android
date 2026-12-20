package com.drshlemko.orthotrauma

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.relocation.bringIntoViewRequester
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties


@Composable
internal fun ArticleToolButton(ids: List<String>, uk: Boolean, source: (String) -> Unit) {
    if (ids.isEmpty()) return
    var open by remember(ids,uk) { mutableStateOf(false) }
    val label=if(ids.size==1) articleForm(ids.first(),uk).title else
        if(uk) "Кетамін · початкова доза" else "Ketamine · initial dose"
    FilledTonalButton(onClick={open=true},modifier=Modifier.fillMaxWidth().heightIn(min=48.dp)) {
        OrthoIcon(R.drawable.nav_bottom_calc,null)
        Spacer(Modifier.width(10.dp))
        Text(label,Modifier.weight(1f))
        OrthoIcon(R.drawable.ic_chevron,null,size=18.dp)
    }
    if (open) Dialog(onDismissRequest={open=false}, properties=DialogProperties(usePlatformDefaultWidth=false)) {
        Surface(Modifier.imePadding().padding(12.dp).widthIn(max=500.dp).fillMaxWidth().heightIn(max=760.dp),
            color=MaterialTheme.colorScheme.surface,shape=RoundedCornerShape(22.dp)) {
            Column(Modifier.padding(horizontal=16.dp,vertical=8.dp)) {
                Row(verticalAlignment=Alignment.CenterVertically) {
                    Text(label,Modifier.weight(1f),style=MaterialTheme.typography.titleMedium)
                    TextButton(onClick={open=false}) { Text(if(uk)"Закрити" else "Close") }
                }
                var selection by remember { mutableStateOf(ids.singleOrNull()) }
                Column(Modifier.weight(1f,fill=false).verticalScroll(rememberScrollState()).padding(bottom=10.dp),
                    verticalArrangement=Arrangement.spacedBy(10.dp)) {
                    if (ids.size>1) {
                        Text(if(uk)"Оберіть показання і шлях введення" else "Select indication and route")
                        for (id in ids) {
                            val active=id==selection
                            val palette=MaterialTheme.colorScheme
                            Surface(onClick={selection=id},modifier=Modifier.fillMaxWidth(),
                                shape=RoundedCornerShape(14.dp),
                                color=if(active)palette.primaryContainer else palette.surfaceVariant) {
                                Row(Modifier.heightIn(min=48.dp).padding(horizontal=12.dp),verticalAlignment=Alignment.CenterVertically) {
                                    RadioButton(selected=active,onClick=null)
                                    Spacer(Modifier.width(10.dp))
                                    Text(articleForm(id,uk).title)
                                }
                            }
                        }
                    }
                    selection?.let { key(it) { ArticleInputs(it,uk,source) } }
                }
            }
        }
    }
}

@OptIn(androidx.compose.foundation.ExperimentalFoundationApi::class)
@Composable
private fun ArticleInputs(id:String,uk:Boolean,source:(String)->Unit) {
    val form=remember(id,uk){ articleForm(id,uk) }
    // No demographic or dosing data in saved state, preferences or navigation.
    var data by remember { mutableStateOf(List(form.fields.size){""}) }
    var confirmed by remember { mutableStateOf(false) }
    var answer by remember { mutableStateOf<ArticleAnswer?>(null) }
    val focus=LocalFocusManager.current
    val bring=remember { androidx.compose.foundation.relocation.BringIntoViewRequester() }
    val colors=MaterialTheme.colorScheme
    fun clearResult(){ answer=null;confirmed=false }
    if(id=="polytrauma") TxaPhases(uk)
    Text(form.note,style=MaterialTheme.typography.bodyMedium)
    form.fields.forEachIndexed { i,field ->
        fun change(value:String){
            data=data.toMutableList().apply { set(i,value) }
            clearResult()
        }
        if(field.options.isEmpty()){
            OutlinedTextField(value=data[i],onValueChange={change(it)},modifier=Modifier.fillMaxWidth(),
                singleLine=true,label={Text(field.label)},placeholder={Text(articleNumber(field.low,uk)+"–"+articleNumber(field.high,uk))},
                keyboardOptions=KeyboardOptions(keyboardType=if(field.whole) KeyboardType.Number else KeyboardType.Decimal))
        } else {
            Text(field.label,style=MaterialTheme.typography.labelLarge)
            Row(Modifier.fillMaxWidth(),horizontalArrangement=Arrangement.spacedBy(8.dp)){
                field.options.forEach { option ->
                    val value=option.toString()
                    FilterChip(selected=data[i]==value,onClick={focus.clearFocus();change(value)},
                        modifier=Modifier.weight(1f).heightIn(min=48.dp),label={Text(value)})
                }
            }
        }
    }
    if(form.confirm.isNotEmpty()){
        Row(Modifier.fillMaxWidth().toggleable(confirmed,role=androidx.compose.ui.semantics.Role.Checkbox,
            onValueChange={confirmed=it;answer=null}),verticalAlignment=Alignment.CenterVertically) {
            Checkbox(checked=confirmed,onCheckedChange=null)
            Text(form.confirm,Modifier.padding(10.dp),style=MaterialTheme.typography.bodyMedium)
        }
    }
    Row(verticalAlignment=Alignment.CenterVertically) {
        Button(onClick={focus.clearFocus();answer=articleResult(id,uk,data,confirmed)},modifier=Modifier.weight(1f)) {
            Text(if(uk)"Розрахувати" else "Calculate")
        }
        TextButton(onClick={focus.clearFocus();data=List(form.fields.size){""};clearResult()}) {
            Text(if(uk)"Скинути" else "Reset")
        }
    }
    answer?.let { result ->
        Column(Modifier.fillMaxWidth().bringIntoViewRequester(bring)
            .semantics { liveRegion=LiveRegionMode.Polite }
            .background(if(result.valid)colors.primaryContainer else colors.errorContainer,RoundedCornerShape(14.dp))
            .padding(14.dp),verticalArrangement=Arrangement.spacedBy(6.dp)){
            if(result.valid)Text(result.value,style=MaterialTheme.typography.titleMedium,color=colors.onPrimaryContainer)
            result.band?.let { OutputChart(it,uk) }
            Text(result.detail,style=MaterialTheme.typography.bodyMedium,
                color=if(result.valid)colors.onPrimaryContainer else colors.onErrorContainer)
        }
        LaunchedEffect(result) { bring.bringIntoView() }
    }
    if(form.url.isNotEmpty())TextButton(onClick={source(form.url)}) { Text(form.source) }
}

// Two independent scales. Bars show the range, not elapsed time since a dose.
@Composable
internal fun SedationRanges(uk:Boolean) {
    val palette=MaterialTheme.colorScheme
    OrthoCard {
        Text(if(uk)"Діти · час дії кетаміну" else "Children · ketamine timing",style=MaterialTheme.typography.titleMedium)
        for(chart in sedationCharts(uk)){
            Text(chart.title,style=MaterialTheme.typography.labelLarge)
            chart.rows.forEachIndexed { index,r ->
                Row(Modifier.fillMaxWidth(),verticalAlignment=Alignment.CenterVertically,horizontalArrangement=Arrangement.spacedBy(10.dp)){
                    Text(r.route,Modifier.width(40.dp),style=MaterialTheme.typography.labelLarge)
                    androidx.compose.foundation.Canvas(Modifier.weight(1f).height(18.dp)){
                        val unit=size.width/chart.limit
                        val mid=size.height/2
                        val color=if(index==0)palette.primary else palette.tertiary
                        fun point(x:Int)=androidx.compose.ui.geometry.Offset(unit*x,mid)
                        drawLine(palette.outlineVariant,point(0),point(chart.limit),3.dp.toPx())
                        drawLine(color,point(r.low),point(r.high),7.dp.toPx())
                        drawCircle(color,4.dp.toPx(),point(r.low))
                        drawCircle(color,4.dp.toPx(),point(r.high))
                    }
                    Text(r.label,Modifier.width(92.dp),style=MaterialTheme.typography.bodyMedium)
                }
            }
        }
        Text(if(uk)"RCH · орієнтовний час. Рішення про додаткову дозу залежить від повторної оцінки."
             else "RCH · approximate times. Reassess clinically before considering a further dose.",
            style=MaterialTheme.typography.bodySmall,color=palette.onSurfaceVariant)
    }
}

@Composable
private fun TxaPhases(uk:Boolean) {
    val c=MaterialTheme.colorScheme
    txaPhases(uk).forEachIndexed { i,line ->
        Row(Modifier.fillMaxWidth().background(if(i==0)c.surfaceVariant else c.primaryContainer,
            RoundedCornerShape(14.dp)).padding(horizontal=12.dp,vertical=10.dp),
            verticalAlignment=Alignment.CenterVertically,horizontalArrangement=Arrangement.spacedBy(12.dp)){
            Text((i+1).toString(),style=MaterialTheme.typography.titleLarge,color=c.primary)
            Text(line,color=if(i==0)c.onSurfaceVariant else c.onPrimaryContainer,
                style=MaterialTheme.typography.titleSmall)
        }
    }
}

@Composable
private fun OutputChart(band:OutputBand,uk:Boolean) {
    val c=MaterialTheme.colorScheme
    androidx.compose.foundation.Canvas(Modifier.fillMaxWidth().height(30.dp).padding(horizontal=8.dp)){
        val mid=size.height/2
        fun point(n:Double)=androidx.compose.ui.geometry.Offset(size.width*(n/band.scale).toFloat(),mid)
        drawLine(c.onPrimaryContainer.copy(alpha=.25f),point(0.0),point(band.scale),3.dp.toPx())
        drawLine(c.primary,point(band.low),point(band.high),9.dp.toPx())
        drawCircle(c.primaryContainer,8.dp.toPx(),point(band.observed))
        drawCircle(c.onPrimaryContainer,5.dp.toPx(),point(band.observed))
    }
    Text(if(uk)"Смуга — цільовий діурез. Точка — виміряний, мл/год."
         else "Band shows the urine target. Dot shows measured output in mL/h.",
         style=MaterialTheme.typography.bodySmall,color=c.onPrimaryContainer)
}
