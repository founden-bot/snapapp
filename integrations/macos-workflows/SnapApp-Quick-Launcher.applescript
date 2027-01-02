-- SnapApp v0.3.54 AppleScript Quick Launcher (macOS 14+)
-- Triggers SnapApp's native snapapp:// URL scheme for 100% local offline API-key/JWT/SSN solid redaction,
-- scrolling capture, or 1-2-3 step-by-step guides (zero cloud uploads).
-- Install SnapApp: https://snapapp.im/download  (or: brew tap founden-bot/tap && brew install --cask snapapp)

set actionList to {"Capture & Auto-Redact Secrets (snapapp://capture)", "Scrolling Screenshot (snapapp://scroll)", "New 1-2-3 Step Guide (snapapp://guide)", "Open Image to Redact (snapapp://open)"}
set picked to choose from list actionList with title "SnapApp v0.3.54" with prompt "Choose a local capture or redaction action:" default items {item 1 of actionList}
if picked is false then return
set choiceText to item 1 of picked
if choiceText contains "capture" then
	open location "snapapp://capture"
else if choiceText contains "scroll" then
	open location "snapapp://scroll"
else if choiceText contains "guide" then
	open location "snapapp://guide"
else if choiceText contains "open" then
	open location "snapapp://open"
end if
