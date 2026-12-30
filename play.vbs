' Started by the Steam shortcut. Runs the port and the achievement watcher without a console window.
Set sh = CreateObject("WScript.Shell")
here = CreateObject("Scripting.FileSystemObject").GetParentFolderName(WScript.ScriptFullName)
q = Chr(34)
code = sh.Run(q & WScript.Arguments(0) & q & " " & q & here & "\gta6-steam.mjs" & q & " play " & q & WScript.Arguments(1) & q, 0, True)
If code <> 0 Then MsgBox "The port closed with an error (" & code & "). Details: " & here & "\log.txt", 48, "Grand Theft Auto VI"
