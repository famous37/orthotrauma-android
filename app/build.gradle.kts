plugins { id("com.android.application"); id("org.jetbrains.kotlin.android"); id("org.jetbrains.kotlin.plugin.compose") }
val signingPath = System.getenv("ORTHO_KEYSTORE_PATH")
val signingPassword = System.getenv("ORTHO_KEYSTORE_PASSWORD")
val distribution = providers.gradleProperty("distribution").orNull ?: "github"
val internalApk = distribution == "internal"
android {
 namespace = "com.drshlemko.orthotrauma"
 compileSdk = 36
 defaultConfig {
  applicationId = if (internalApk) "com.drshlemko.orthotrauma.internal" else "com.drshlemko.orthotrauma"
  minSdk = 26
  targetSdk = 36
  versionCode = if (internalApk) 145 else 130
  versionName = if (internalApk) "1.3.0-internal.16" else "1.3.0-internal.1"
  manifestPlaceholders["orthoLabel"] = if (internalApk) "OrthoTrauma Test" else "OrthoTrauma"
  buildConfigField("boolean", "GITHUB_UPDATES", (distribution == "github").toString())
 }
 buildFeatures { compose = true; buildConfig = true }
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
   isMinifyEnabled = internalApk
   if (internalApk) proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"))
  }
 }
 compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
 kotlinOptions { jvmTarget = "17" }
}
dependencies {
 implementation(platform("androidx.compose:compose-bom:2025.05.01"))
 implementation("androidx.activity:activity-compose:1.10.1")
 implementation("androidx.compose.material3:material3")
 implementation("androidx.compose.ui:ui")
 implementation("androidx.webkit:webkit:1.13.0")
 implementation("org.jsoup:jsoup:1.19.1")
 implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.10.2")
 testImplementation("junit:junit:4.13.2")
}