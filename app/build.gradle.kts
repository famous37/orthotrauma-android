plugins { id("com.android.application"); id("org.jetbrains.kotlin.plugin.compose") }
val signingPath = System.getenv("ORTHO_KEYSTORE_PATH")
val signingPassword = System.getenv("ORTHO_KEYSTORE_PASSWORD")
val distribution = providers.gradleProperty("distribution").orNull ?: "github"
val internalApk = distribution == "internal"
android {
 namespace = "com.drshlemko.orthotrauma"
 compileSdk { version = release(37) { minorApiLevel = 1 } }
 defaultConfig {
  applicationId = if (internalApk) "com.drshlemko.orthotrauma.internal" else "com.drshlemko.orthotrauma"
  minSdk = 26
  targetSdk = 37
  versionCode = if (internalApk) 160 else 158
  versionName = if (internalApk) "1.3.0-internal.30" else "1.3.0"
  manifestPlaceholders["orthoLabel"] = if (internalApk) "OrthoTrauma Test" else "OrthoTrauma"
  buildConfigField("boolean", "GITHUB_UPDATES", (distribution == "github").toString())
 }
 buildFeatures { compose = true; buildConfig = true }
 // Widget and shortcut labels must follow the in-app language even offline.
 bundle { language { enableSplit = false } }
 signingConfigs {
  if (!signingPath.isNullOrBlank() && !signingPassword.isNullOrBlank()) {
   create("permanent") {
    storeFile = file(signingPath)
    storeType = "PKCS12"
    storePassword = signingPassword
    keyAlias = "orthotrauma"
    keyPassword = signingPassword
   }
  }
 }
 buildTypes {
  release {
   signingConfig = signingConfigs.findByName("permanent")
   isMinifyEnabled = true
   isShrinkResources = true
   proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"))
  }
 }
 compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
}
dependencies {
 implementation(platform("androidx.compose:compose-bom:2026.12.00"))
 implementation("androidx.activity:activity-compose:1.13.1")
 implementation("androidx.compose.material3:material3")
 implementation("androidx.compose.ui:ui")
 implementation("androidx.webkit:webkit:1.18.0")
 implementation("org.jsoup:jsoup:1.24.1")
 implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.11.0")
 testImplementation("junit:junit:4.13.2")
}
