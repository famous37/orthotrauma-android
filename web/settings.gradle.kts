pluginManagement {
    repositories {
        if (providers.gradleProperty("centralMirror").isPresent) {
            maven("https://maven-central.storage-download.googleapis.com/maven2/")
        }
        gradlePluginPortal()
        mavenCentral()
    }
}
dependencyResolutionManagement {
    repositories {
        if (providers.gradleProperty("centralMirror").isPresent) {
            maven("https://maven-central.storage-download.googleapis.com/maven2/")
        }
        mavenCentral()
    }
}
rootProject.name = "orthotrauma-web"
