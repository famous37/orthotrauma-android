package com.drshlemko.orthotrauma
import org.junit.Assert.assertEquals
import org.junit.Test
class LanguageTest {
 @Test fun systemDefaults() {
  assertEquals("uk", systemLanguage("uk"))
  assertEquals("en", systemLanguage("en"))
  assertEquals("en", systemLanguage("en-GB"))
  assertEquals("uk", systemLanguage("uk-UA"))
  assertEquals("en", systemLanguage("fr"))
 }
 @Test fun versionAsset() {
  assertEquals(12, assetVersion("OrthoTrauma-12.apk"))
  assertEquals(null, assetVersion("untrusted.apk"))
 }
}