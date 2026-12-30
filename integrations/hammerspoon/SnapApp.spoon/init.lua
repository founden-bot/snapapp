--- === SnapApp ===
---
--- Trigger SnapApp (https://snapapp.im/) captures, scrolling screenshots, step-by-step guides, and image markup from Hammerspoon on macOS.
--- License: MIT

local obj = {}
obj.__index = obj

obj.name = "SnapApp"
obj.version = "1.1.0"
obj.author = "SnapApp <https://snapapp.im>"
obj.homepage = "https://snapapp.im"
obj.license = "MIT"

function obj:capture()
  hs.urlevent.openURL("snapapp://capture")
end

function obj:scroll()
  hs.urlevent.openURL("snapapp://scroll")
end

function obj:guide()
  hs.urlevent.openURL("snapapp://guide")
end

function obj:openImage()
  hs.urlevent.openURL("snapapp://open")
end

function obj:openSettings()
  hs.urlevent.openURL("snapapp://settings")
end

function obj:bindHotkeys(mapping)
  local spec = {
    capture = hs.fnutils.partial(self.capture, self),
    scroll = hs.fnutils.partial(self.scroll, self),
    guide = hs.fnutils.partial(self.guide, self),
    openImage = hs.fnutils.partial(self.openImage, self),
    openSettings = hs.fnutils.partial(self.openSettings, self),
  }
  hs.spoons.bindHotkeysToSpec(spec, mapping)
  return self
end

return obj
