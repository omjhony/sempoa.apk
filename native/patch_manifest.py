import sys
p = sys.argv[1]
s = open(p, encoding="utf-8").read()
perm = '<uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />'
prov = ('<provider android:name="androidx.core.content.FileProvider" '
        'android:authorities="${applicationId}.fileprovider" android:exported="false" '
        'android:grantUriPermissions="true"><meta-data '
        'android:name="android.support.FILE_PROVIDER_PATHS" android:resource="@xml/file_paths" /></provider>')
assert "</application>" in s and "<application" in s
if "REQUEST_INSTALL_PACKAGES" not in s:
    s = s.replace("<application", perm + "\n    <application", 1)
if "fileprovider" not in s:
    s = s.replace("</application>", prov + "\n    </application>", 1)
open(p, "w", encoding="utf-8").write(s)
