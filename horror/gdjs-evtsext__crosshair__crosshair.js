
gdjs.evtsExt__Crosshair__Crosshair = gdjs.evtsExt__Crosshair__Crosshair || {};

/**
 * Object generated from Crosshair
 */
gdjs.evtsExt__Crosshair__Crosshair.Crosshair = class Crosshair extends gdjs.CustomRuntimeObject2D {
  constructor(parentInstanceContainer, objectData, instanceData) {
    super(parentInstanceContainer, objectData, instanceData);
    this._parentInstanceContainer = parentInstanceContainer;

    this._objectData = {};
    
    this._objectData.Color = objectData.content.Color !== undefined ? objectData.content.Color : "255;255;255";
    this._objectData.TargetColor = objectData.content.TargetColor !== undefined ? objectData.content.TargetColor : "255;64;64";
    this._objectData.FollowCursor = objectData.content.FollowCursor !== undefined ? objectData.content.FollowCursor : true;
    this._objectData.ShouldHideCursor = objectData.content.ShouldHideCursor !== undefined ? objectData.content.ShouldHideCursor : true;
    this._objectData.MaxSpread = objectData.content.MaxSpread !== undefined ? objectData.content.MaxSpread : Number("24") || 0;
    this._objectData.SpreadRecovery = objectData.content.SpreadRecovery !== undefined ? objectData.content.SpreadRecovery : Number("60") || 0;
    this._objectData.HitMarkerDuration = objectData.content.HitMarkerDuration !== undefined ? objectData.content.HitMarkerDuration : Number("0.25") || 0;
    this._objectData.Spread = Number("0") || 0;
    this._objectData.IsOnTarget = false;
    this._objectData.HitMarkerTime = Number("0") || 0;
    this._objectData.RingBaseWidth = Number("0") || 0;
    this._objectData.RingBaseHeight = Number("0") || 0;
    this._objectData.AppliedColor = "";
    this._objectData.WantedColor = "";
    this._objectData.IsCursorHidden = false;
    

    if (!objectData.isFakeObjectForVariantEditor) {
      // It calls the onCreated super implementation at the end.
      this.onCreated();
    }
  }

  // Hot-reload:
  updateFromObjectData(oldObjectData, newObjectData) {
    super.updateFromObjectData(oldObjectData, newObjectData);
    if (oldObjectData.content.Color !== newObjectData.content.Color)
      this._objectData.Color = newObjectData.content.Color;
    if (oldObjectData.content.TargetColor !== newObjectData.content.TargetColor)
      this._objectData.TargetColor = newObjectData.content.TargetColor;
    if (oldObjectData.content.FollowCursor !== newObjectData.content.FollowCursor)
      this._objectData.FollowCursor = newObjectData.content.FollowCursor;
    if (oldObjectData.content.ShouldHideCursor !== newObjectData.content.ShouldHideCursor)
      this._objectData.ShouldHideCursor = newObjectData.content.ShouldHideCursor;
    if (oldObjectData.content.MaxSpread !== newObjectData.content.MaxSpread)
      this._objectData.MaxSpread = newObjectData.content.MaxSpread;
    if (oldObjectData.content.SpreadRecovery !== newObjectData.content.SpreadRecovery)
      this._objectData.SpreadRecovery = newObjectData.content.SpreadRecovery;
    if (oldObjectData.content.HitMarkerDuration !== newObjectData.content.HitMarkerDuration)
      this._objectData.HitMarkerDuration = newObjectData.content.HitMarkerDuration;
    if (oldObjectData.content.Spread !== newObjectData.content.Spread)
      this._objectData.Spread = newObjectData.content.Spread;
    if (oldObjectData.content.IsOnTarget !== newObjectData.content.IsOnTarget)
      this._objectData.IsOnTarget = newObjectData.content.IsOnTarget;
    if (oldObjectData.content.HitMarkerTime !== newObjectData.content.HitMarkerTime)
      this._objectData.HitMarkerTime = newObjectData.content.HitMarkerTime;
    if (oldObjectData.content.RingBaseWidth !== newObjectData.content.RingBaseWidth)
      this._objectData.RingBaseWidth = newObjectData.content.RingBaseWidth;
    if (oldObjectData.content.RingBaseHeight !== newObjectData.content.RingBaseHeight)
      this._objectData.RingBaseHeight = newObjectData.content.RingBaseHeight;
    if (oldObjectData.content.AppliedColor !== newObjectData.content.AppliedColor)
      this._objectData.AppliedColor = newObjectData.content.AppliedColor;
    if (oldObjectData.content.WantedColor !== newObjectData.content.WantedColor)
      this._objectData.WantedColor = newObjectData.content.WantedColor;
    if (oldObjectData.content.IsCursorHidden !== newObjectData.content.IsCursorHidden)
      this._objectData.IsCursorHidden = newObjectData.content.IsCursorHidden;

    this.onHotReloading(this._parentInstanceContainer);
    return true;
  }

  // Properties:
  
  _getColor() {
    return this._objectData.Color !== undefined ? this._objectData.Color : "255;255;255";
  }
  _setColor(newValue) {
    this._objectData.Color = newValue;
  }
  _getTargetColor() {
    return this._objectData.TargetColor !== undefined ? this._objectData.TargetColor : "255;64;64";
  }
  _setTargetColor(newValue) {
    this._objectData.TargetColor = newValue;
  }
  _getFollowCursor() {
    return this._objectData.FollowCursor !== undefined ? this._objectData.FollowCursor : true;
  }
  _setFollowCursor(newValue) {
    this._objectData.FollowCursor = newValue;
  }
  _toggleFollowCursor() {
    this._setFollowCursor(!this._getFollowCursor());
  }
  _getShouldHideCursor() {
    return this._objectData.ShouldHideCursor !== undefined ? this._objectData.ShouldHideCursor : true;
  }
  _setShouldHideCursor(newValue) {
    this._objectData.ShouldHideCursor = newValue;
  }
  _toggleShouldHideCursor() {
    this._setShouldHideCursor(!this._getShouldHideCursor());
  }
  _getMaxSpread() {
    return this._objectData.MaxSpread !== undefined ? this._objectData.MaxSpread : Number("24") || 0;
  }
  _setMaxSpread(newValue) {
    this._objectData.MaxSpread = newValue;
  }
  _getSpreadRecovery() {
    return this._objectData.SpreadRecovery !== undefined ? this._objectData.SpreadRecovery : Number("60") || 0;
  }
  _setSpreadRecovery(newValue) {
    this._objectData.SpreadRecovery = newValue;
  }
  _getHitMarkerDuration() {
    return this._objectData.HitMarkerDuration !== undefined ? this._objectData.HitMarkerDuration : Number("0.25") || 0;
  }
  _setHitMarkerDuration(newValue) {
    this._objectData.HitMarkerDuration = newValue;
  }
  _getSpread() {
    return this._objectData.Spread !== undefined ? this._objectData.Spread : Number("0") || 0;
  }
  _setSpread(newValue) {
    this._objectData.Spread = newValue;
  }
  _getIsOnTarget() {
    return this._objectData.IsOnTarget !== undefined ? this._objectData.IsOnTarget : false;
  }
  _setIsOnTarget(newValue) {
    this._objectData.IsOnTarget = newValue;
  }
  _toggleIsOnTarget() {
    this._setIsOnTarget(!this._getIsOnTarget());
  }
  _getHitMarkerTime() {
    return this._objectData.HitMarkerTime !== undefined ? this._objectData.HitMarkerTime : Number("0") || 0;
  }
  _setHitMarkerTime(newValue) {
    this._objectData.HitMarkerTime = newValue;
  }
  _getRingBaseWidth() {
    return this._objectData.RingBaseWidth !== undefined ? this._objectData.RingBaseWidth : Number("0") || 0;
  }
  _setRingBaseWidth(newValue) {
    this._objectData.RingBaseWidth = newValue;
  }
  _getRingBaseHeight() {
    return this._objectData.RingBaseHeight !== undefined ? this._objectData.RingBaseHeight : Number("0") || 0;
  }
  _setRingBaseHeight(newValue) {
    this._objectData.RingBaseHeight = newValue;
  }
  _getAppliedColor() {
    return this._objectData.AppliedColor !== undefined ? this._objectData.AppliedColor : "";
  }
  _setAppliedColor(newValue) {
    this._objectData.AppliedColor = newValue;
  }
  _getWantedColor() {
    return this._objectData.WantedColor !== undefined ? this._objectData.WantedColor : "";
  }
  _setWantedColor(newValue) {
    this._objectData.WantedColor = newValue;
  }
  _getIsCursorHidden() {
    return this._objectData.IsCursorHidden !== undefined ? this._objectData.IsCursorHidden : false;
  }
  _setIsCursorHidden(newValue) {
    this._objectData.IsCursorHidden = newValue;
  }
  _toggleIsCursorHidden() {
    this._setIsCursorHidden(!this._getIsCursorHidden());
  }

  

  
}

// Methods:
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext = {};
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.idToCallbackMap = new Map();
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDObjectObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDObjectObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDRingObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDRingObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDCenterObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDCenterObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDHitMarkerObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDHitMarkerObjects2= [];


gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.mapOfEmptyGDRingObjects = Hashtable.newFrom({"Ring": []});
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(eventsFunctionContext.getObjects("Arm"), gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1);
gdjs.copyArray(eventsFunctionContext.getObjects("HitMarker"), gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDHitMarkerObjects1);
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1[i].returnVariable(gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1[i].getVariables().get("BaseX")).setNumber((gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1[i].getPointX("")));
}
}
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1[i].returnVariable(gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1[i].getVariables().get("BaseY")).setNumber((gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1[i].getPointY("")));
}
}
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1[i].returnVariable(gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1[i].getVariables().get("DirectionX")).setNumber((gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1[i].getCenterXInScene()) / Math.max(0.0001, Math.sqrt(Math.pow((gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1[i].getCenterXInScene()), 2) + Math.pow((gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1[i].getCenterYInScene()), 2))));
}
}
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1[i].returnVariable(gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1[i].getVariables().get("DirectionY")).setNumber((gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1[i].getCenterYInScene()) / Math.max(0.0001, Math.sqrt(Math.pow((gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1[i].getCenterXInScene()), 2) + Math.pow((gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1[i].getCenterYInScene()), 2))));
}
}
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDHitMarkerObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDHitMarkerObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.getSceneInstancesCount(eventsFunctionContext, gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.mapOfEmptyGDRingObjects) > 0;
if (isConditionTrue_0) {
gdjs.copyArray(eventsFunctionContext.getObjects("Ring"), gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDRingObjects1);
{eventsFunctionContext.getObjects("Object")[0]._setRingBaseWidth((( gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDRingObjects1.length === 0 ) ? 0 :gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDRingObjects1[0].getWidth()))
}
{eventsFunctionContext.getObjects("Object")[0]._setRingBaseHeight((( gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDRingObjects1.length === 0 ) ? 0 :gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDRingObjects1[0].getHeight()))
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = eventsFunctionContext.getObjects("Object")[0]._getShouldHideCursor();
}
if (isConditionTrue_0) {
{gdjs.evtTools.input.hideCursor(runtimeScene);
}
{eventsFunctionContext.getObjects("Object")[0]._setIsCursorHidden(true)
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(eventsFunctionContext.getObjects("Object"), gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDObjectObjects1);
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDObjectObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDObjectObjects1[i].FollowCursorPosition(eventsFunctionContext);
}
}
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDObjectObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDObjectObjects1[i].Update(eventsFunctionContext);
}
}
}

}


};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreated = function(parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._instanceContainer;
let scopeInstanceContainer = this._instanceContainer;
var thisObjectList = [this];
var Object = Hashtable.newFrom({Object: thisObjectList});
var thisGDRingObjectsList = [...runtimeScene.getObjects("Ring")];
var GDRingObjects = Hashtable.newFrom({"Ring": thisGDRingObjectsList});
var thisGDArmObjectsList = [...runtimeScene.getObjects("Arm")];
var GDArmObjects = Hashtable.newFrom({"Arm": thisGDArmObjectsList});
var thisGDCenterObjectsList = [...runtimeScene.getObjects("Center")];
var GDCenterObjects = Hashtable.newFrom({"Center": thisGDCenterObjectsList});
var thisGDHitMarkerObjectsList = [...runtimeScene.getObjects("HitMarker")];
var GDHitMarkerObjects = Hashtable.newFrom({"HitMarker": thisGDHitMarkerObjectsList});
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
, "Ring": GDRingObjects
, "Arm": GDArmObjects
, "Center": GDCenterObjects
, "HitMarker": GDHitMarkerObjects
},
  _objectArraysMap: {
"Object": thisObjectList
, "Ring": thisGDRingObjectsList
, "Arm": thisGDArmObjectsList
, "Center": thisGDCenterObjectsList
, "HitMarker": thisGDHitMarkerObjectsList
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Crosshair"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Crosshair"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDHitMarkerObjects2.length = 0;

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onCreatedContext.GDHitMarkerObjects2.length = 0;

gdjs.CustomRuntimeObject.prototype.onCreated.call(this);

return;
}
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext = {};
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.idToCallbackMap = new Map();
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDObjectObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDObjectObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDRingObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDRingObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDArmObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDArmObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDCenterObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDCenterObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDHitMarkerObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDHitMarkerObjects2= [];


gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = eventsFunctionContext.getObjects("Object")[0]._getIsCursorHidden();
}
if (isConditionTrue_0) {
{gdjs.evtTools.input.showCursor(runtimeScene);
}
}

}


};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroy = function(parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._instanceContainer;
let scopeInstanceContainer = this._instanceContainer;
var thisObjectList = [this];
var Object = Hashtable.newFrom({Object: thisObjectList});
var thisGDRingObjectsList = [...runtimeScene.getObjects("Ring")];
var GDRingObjects = Hashtable.newFrom({"Ring": thisGDRingObjectsList});
var thisGDArmObjectsList = [...runtimeScene.getObjects("Arm")];
var GDArmObjects = Hashtable.newFrom({"Arm": thisGDArmObjectsList});
var thisGDCenterObjectsList = [...runtimeScene.getObjects("Center")];
var GDCenterObjects = Hashtable.newFrom({"Center": thisGDCenterObjectsList});
var thisGDHitMarkerObjectsList = [...runtimeScene.getObjects("HitMarker")];
var GDHitMarkerObjects = Hashtable.newFrom({"HitMarker": thisGDHitMarkerObjectsList});
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
, "Ring": GDRingObjects
, "Arm": GDArmObjects
, "Center": GDCenterObjects
, "HitMarker": GDHitMarkerObjects
},
  _objectArraysMap: {
"Object": thisObjectList
, "Ring": thisGDRingObjectsList
, "Arm": thisGDArmObjectsList
, "Center": thisGDCenterObjectsList
, "HitMarker": thisGDHitMarkerObjectsList
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Crosshair"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Crosshair"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDHitMarkerObjects2.length = 0;

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.onDestroyContext.GDHitMarkerObjects2.length = 0;


return;
}
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext = {};
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.idToCallbackMap = new Map();
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDObjectObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDObjectObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDRingObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDRingObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDArmObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDArmObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDCenterObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDCenterObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDHitMarkerObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDHitMarkerObjects2= [];


gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(eventsFunctionContext.getObjects("Object"), gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDObjectObjects1);
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDObjectObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDObjectObjects1[i].FollowCursorPosition(eventsFunctionContext);
}
}
}

}


};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEvents = function(parentEventsFunctionContext) {
this._instanceContainer.getOnceTriggers().startNewFrame();
var that = this;
var runtimeScene = this._instanceContainer;
let scopeInstanceContainer = this._instanceContainer;
var thisObjectList = [this];
var Object = Hashtable.newFrom({Object: thisObjectList});
var thisGDRingObjectsList = [...runtimeScene.getObjects("Ring")];
var GDRingObjects = Hashtable.newFrom({"Ring": thisGDRingObjectsList});
var thisGDArmObjectsList = [...runtimeScene.getObjects("Arm")];
var GDArmObjects = Hashtable.newFrom({"Arm": thisGDArmObjectsList});
var thisGDCenterObjectsList = [...runtimeScene.getObjects("Center")];
var GDCenterObjects = Hashtable.newFrom({"Center": thisGDCenterObjectsList});
var thisGDHitMarkerObjectsList = [...runtimeScene.getObjects("HitMarker")];
var GDHitMarkerObjects = Hashtable.newFrom({"HitMarker": thisGDHitMarkerObjectsList});
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
, "Ring": GDRingObjects
, "Arm": GDArmObjects
, "Center": GDCenterObjects
, "HitMarker": GDHitMarkerObjects
},
  _objectArraysMap: {
"Object": thisObjectList
, "Ring": thisGDRingObjectsList
, "Arm": thisGDArmObjectsList
, "Center": thisGDCenterObjectsList
, "HitMarker": thisGDHitMarkerObjectsList
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Crosshair"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Crosshair"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDHitMarkerObjects2.length = 0;

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPreEventsContext.GDHitMarkerObjects2.length = 0;


return;
}
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext = {};
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.idToCallbackMap = new Map();
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDObjectObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDObjectObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDRingObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDRingObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDArmObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDArmObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDCenterObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDCenterObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDHitMarkerObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDHitMarkerObjects2= [];


gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(eventsFunctionContext.getObjects("Object"), gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDObjectObjects1);
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDObjectObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDObjectObjects1[i].Update(eventsFunctionContext);
}
}
}

}


};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEvents = function(parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._instanceContainer;
let scopeInstanceContainer = this._instanceContainer;
var thisObjectList = [this];
var Object = Hashtable.newFrom({Object: thisObjectList});
var thisGDRingObjectsList = [...runtimeScene.getObjects("Ring")];
var GDRingObjects = Hashtable.newFrom({"Ring": thisGDRingObjectsList});
var thisGDArmObjectsList = [...runtimeScene.getObjects("Arm")];
var GDArmObjects = Hashtable.newFrom({"Arm": thisGDArmObjectsList});
var thisGDCenterObjectsList = [...runtimeScene.getObjects("Center")];
var GDCenterObjects = Hashtable.newFrom({"Center": thisGDCenterObjectsList});
var thisGDHitMarkerObjectsList = [...runtimeScene.getObjects("HitMarker")];
var GDHitMarkerObjects = Hashtable.newFrom({"HitMarker": thisGDHitMarkerObjectsList});
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
, "Ring": GDRingObjects
, "Arm": GDArmObjects
, "Center": GDCenterObjects
, "HitMarker": GDHitMarkerObjects
},
  _objectArraysMap: {
"Object": thisObjectList
, "Ring": thisGDRingObjectsList
, "Arm": thisGDArmObjectsList
, "Center": thisGDCenterObjectsList
, "HitMarker": thisGDHitMarkerObjectsList
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Crosshair"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Crosshair"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDHitMarkerObjects2.length = 0;

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.doStepPostEventsContext.GDHitMarkerObjects2.length = 0;


return;
}
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext = {};
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.idToCallbackMap = new Map();
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDObjectObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDObjectObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDRingObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDRingObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDArmObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDArmObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDCenterObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDCenterObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDHitMarkerObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDHitMarkerObjects2= [];


gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = eventsFunctionContext.getObjects("Object")[0]._getFollowCursor();
}
if (isConditionTrue_0) {
gdjs.copyArray(eventsFunctionContext.getObjects("Object"), gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDObjectObjects1);
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDObjectObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDObjectObjects1[i].setPosition((gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDObjectObjects1[i].getX()) + gdjs.evtTools.input.getCursorX(runtimeScene, "", 0) * (gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDObjectObjects1[i].getBehavior(eventsFunctionContext.getBehaviorName("Scale")).getScaleX()),(gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDObjectObjects1[i].getY()) + gdjs.evtTools.input.getCursorY(runtimeScene, "", 0) * (gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDObjectObjects1[i].getBehavior(eventsFunctionContext.getBehaviorName("Scale")).getScaleY()));
}
}
}

}


};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPosition = function(parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._instanceContainer;
let scopeInstanceContainer = this._instanceContainer;
var thisObjectList = [this];
var Object = Hashtable.newFrom({Object: thisObjectList});
var thisGDRingObjectsList = [...runtimeScene.getObjects("Ring")];
var GDRingObjects = Hashtable.newFrom({"Ring": thisGDRingObjectsList});
var thisGDArmObjectsList = [...runtimeScene.getObjects("Arm")];
var GDArmObjects = Hashtable.newFrom({"Arm": thisGDArmObjectsList});
var thisGDCenterObjectsList = [...runtimeScene.getObjects("Center")];
var GDCenterObjects = Hashtable.newFrom({"Center": thisGDCenterObjectsList});
var thisGDHitMarkerObjectsList = [...runtimeScene.getObjects("HitMarker")];
var GDHitMarkerObjects = Hashtable.newFrom({"HitMarker": thisGDHitMarkerObjectsList});
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
, "Ring": GDRingObjects
, "Arm": GDArmObjects
, "Center": GDCenterObjects
, "HitMarker": GDHitMarkerObjects
},
  _objectArraysMap: {
"Object": thisObjectList
, "Ring": thisGDRingObjectsList
, "Arm": thisGDArmObjectsList
, "Center": thisGDCenterObjectsList
, "HitMarker": thisGDHitMarkerObjectsList
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Crosshair"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Crosshair"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDHitMarkerObjects2.length = 0;

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.FollowCursorPositionContext.GDHitMarkerObjects2.length = 0;


return;
}
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext = {};
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.idToCallbackMap = new Map();
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDObjectObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDObjectObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDRingObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDRingObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDArmObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDArmObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDCenterObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDCenterObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDHitMarkerObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDHitMarkerObjects2= [];


gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
{
{eventsFunctionContext.getObjects("Object")[0]._setSpread(Math.max(0, eventsFunctionContext.getObjects("Object")[0]._getSpread() - eventsFunctionContext.getObjects("Object")[0]._getSpreadRecovery() * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)))
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(eventsFunctionContext.getObjects("Arm"), gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDArmObjects1);
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDArmObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDArmObjects1[i].setPosition((gdjs.RuntimeObject.getVariableNumber(gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDArmObjects1[i].getVariables().get("BaseX"))) + (gdjs.RuntimeObject.getVariableNumber(gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDArmObjects1[i].getVariables().get("DirectionX"))) * eventsFunctionContext.getObjects("Object")[0]._getSpread(),(gdjs.RuntimeObject.getVariableNumber(gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDArmObjects1[i].getVariables().get("BaseY"))) + (gdjs.RuntimeObject.getVariableNumber(gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDArmObjects1[i].getVariables().get("DirectionY"))) * eventsFunctionContext.getObjects("Object")[0]._getSpread());
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (eventsFunctionContext.getObjects("Object")[0]._getRingBaseWidth() > 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(eventsFunctionContext.getObjects("Ring"), gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDRingObjects1);
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDRingObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDRingObjects1[i].getBehavior(eventsFunctionContext.getBehaviorName("Resizable")).setSize(eventsFunctionContext.getObjects("Object")[0]._getRingBaseWidth() + 2 * eventsFunctionContext.getObjects("Object")[0]._getSpread(), eventsFunctionContext.getObjects("Object")[0]._getRingBaseHeight() + 2 * eventsFunctionContext.getObjects("Object")[0]._getSpread());
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (eventsFunctionContext.getObjects("Object")[0]._getHitMarkerTime() > 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(eventsFunctionContext.getObjects("HitMarker"), gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDHitMarkerObjects1);
{eventsFunctionContext.getObjects("Object")[0]._setHitMarkerTime(eventsFunctionContext.getObjects("Object")[0]._getHitMarkerTime()-(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)))
}
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDHitMarkerObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDHitMarkerObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDHitMarkerObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDHitMarkerObjects1[i].setOpacity(gdjs.evtTools.common.clamp(255 * eventsFunctionContext.getObjects("Object")[0]._getHitMarkerTime() / Math.max(0.0001, eventsFunctionContext.getObjects("Object")[0]._getHitMarkerDuration()), 0, 255));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (eventsFunctionContext.getObjects("Object")[0]._getHitMarkerTime() <= 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(eventsFunctionContext.getObjects("HitMarker"), gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDHitMarkerObjects1);
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDHitMarkerObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDHitMarkerObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
{eventsFunctionContext.getObjects("Object")[0]._setWantedColor(eventsFunctionContext.getObjects("Object")[0]._getColor())
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = eventsFunctionContext.getObjects("Object")[0]._getIsOnTarget();
}
if (isConditionTrue_0) {
{eventsFunctionContext.getObjects("Object")[0]._setWantedColor(eventsFunctionContext.getObjects("Object")[0]._getTargetColor())
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (eventsFunctionContext.getObjects("Object")[0]._getAppliedColor() != eventsFunctionContext.getObjects("Object")[0]._getWantedColor());
}
if (isConditionTrue_0) {
gdjs.copyArray(eventsFunctionContext.getObjects("Arm"), gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDArmObjects1);
gdjs.copyArray(eventsFunctionContext.getObjects("Center"), gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDCenterObjects1);
gdjs.copyArray(eventsFunctionContext.getObjects("Ring"), gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDRingObjects1);
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDCenterObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDCenterObjects1[i].setColor(eventsFunctionContext.getObjects("Object")[0]._getWantedColor());
}
}
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDArmObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDArmObjects1[i].setColor(eventsFunctionContext.getObjects("Object")[0]._getWantedColor());
}
}
{for(var i = 0, len = gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDRingObjects1.length ;i < len;++i) {
    gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDRingObjects1[i].setColor(eventsFunctionContext.getObjects("Object")[0]._getWantedColor());
}
}
{eventsFunctionContext.getObjects("Object")[0]._setAppliedColor(eventsFunctionContext.getObjects("Object")[0]._getWantedColor())
}
}

}


};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.Update = function(parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._instanceContainer;
let scopeInstanceContainer = this._instanceContainer;
var thisObjectList = [this];
var Object = Hashtable.newFrom({Object: thisObjectList});
var thisGDRingObjectsList = [...runtimeScene.getObjects("Ring")];
var GDRingObjects = Hashtable.newFrom({"Ring": thisGDRingObjectsList});
var thisGDArmObjectsList = [...runtimeScene.getObjects("Arm")];
var GDArmObjects = Hashtable.newFrom({"Arm": thisGDArmObjectsList});
var thisGDCenterObjectsList = [...runtimeScene.getObjects("Center")];
var GDCenterObjects = Hashtable.newFrom({"Center": thisGDCenterObjectsList});
var thisGDHitMarkerObjectsList = [...runtimeScene.getObjects("HitMarker")];
var GDHitMarkerObjects = Hashtable.newFrom({"HitMarker": thisGDHitMarkerObjectsList});
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
, "Ring": GDRingObjects
, "Arm": GDArmObjects
, "Center": GDCenterObjects
, "HitMarker": GDHitMarkerObjects
},
  _objectArraysMap: {
"Object": thisObjectList
, "Ring": thisGDRingObjectsList
, "Arm": thisGDArmObjectsList
, "Center": thisGDCenterObjectsList
, "HitMarker": thisGDHitMarkerObjectsList
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Crosshair"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Crosshair"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDHitMarkerObjects2.length = 0;

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.UpdateContext.GDHitMarkerObjects2.length = 0;


return;
}
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext = {};
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.idToCallbackMap = new Map();
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDObjectObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDObjectObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDRingObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDRingObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDArmObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDArmObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDCenterObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDCenterObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDHitMarkerObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDHitMarkerObjects2= [];


gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
{
{eventsFunctionContext.getObjects("Object")[0]._setSpread(gdjs.evtTools.common.clamp(eventsFunctionContext.getObjects("Object")[0]._getSpread() + eventsFunctionContext.getArgument("Amount"), 0, eventsFunctionContext.getObjects("Object")[0]._getMaxSpread()))
}
}

}


};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpread = function(Amount, parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._instanceContainer;
let scopeInstanceContainer = this._instanceContainer;
var thisObjectList = [this];
var Object = Hashtable.newFrom({Object: thisObjectList});
var thisGDRingObjectsList = [...runtimeScene.getObjects("Ring")];
var GDRingObjects = Hashtable.newFrom({"Ring": thisGDRingObjectsList});
var thisGDArmObjectsList = [...runtimeScene.getObjects("Arm")];
var GDArmObjects = Hashtable.newFrom({"Arm": thisGDArmObjectsList});
var thisGDCenterObjectsList = [...runtimeScene.getObjects("Center")];
var GDCenterObjects = Hashtable.newFrom({"Center": thisGDCenterObjectsList});
var thisGDHitMarkerObjectsList = [...runtimeScene.getObjects("HitMarker")];
var GDHitMarkerObjects = Hashtable.newFrom({"HitMarker": thisGDHitMarkerObjectsList});
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
, "Ring": GDRingObjects
, "Arm": GDArmObjects
, "Center": GDCenterObjects
, "HitMarker": GDHitMarkerObjects
},
  _objectArraysMap: {
"Object": thisObjectList
, "Ring": thisGDRingObjectsList
, "Arm": thisGDArmObjectsList
, "Center": thisGDCenterObjectsList
, "HitMarker": thisGDHitMarkerObjectsList
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Crosshair"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Crosshair"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
if (argName === "Amount") return Amount;
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDHitMarkerObjects2.length = 0;

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.AddSpreadContext.GDHitMarkerObjects2.length = 0;


return;
}
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext = {};
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.idToCallbackMap = new Map();
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDObjectObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDObjectObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDRingObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDRingObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDArmObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDArmObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDCenterObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDCenterObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDHitMarkerObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDHitMarkerObjects2= [];


gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
{
{eventsFunctionContext.returnValue = eventsFunctionContext.getObjects("Object")[0]._getSpread();}
}

}


};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.Spread = function(parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._instanceContainer;
let scopeInstanceContainer = this._instanceContainer;
var thisObjectList = [this];
var Object = Hashtable.newFrom({Object: thisObjectList});
var thisGDRingObjectsList = [...runtimeScene.getObjects("Ring")];
var GDRingObjects = Hashtable.newFrom({"Ring": thisGDRingObjectsList});
var thisGDArmObjectsList = [...runtimeScene.getObjects("Arm")];
var GDArmObjects = Hashtable.newFrom({"Arm": thisGDArmObjectsList});
var thisGDCenterObjectsList = [...runtimeScene.getObjects("Center")];
var GDCenterObjects = Hashtable.newFrom({"Center": thisGDCenterObjectsList});
var thisGDHitMarkerObjectsList = [...runtimeScene.getObjects("HitMarker")];
var GDHitMarkerObjects = Hashtable.newFrom({"HitMarker": thisGDHitMarkerObjectsList});
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
, "Ring": GDRingObjects
, "Arm": GDArmObjects
, "Center": GDCenterObjects
, "HitMarker": GDHitMarkerObjects
},
  _objectArraysMap: {
"Object": thisObjectList
, "Ring": thisGDRingObjectsList
, "Arm": thisGDArmObjectsList
, "Center": thisGDCenterObjectsList
, "HitMarker": thisGDHitMarkerObjectsList
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Crosshair"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Crosshair"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDHitMarkerObjects2.length = 0;

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SpreadContext.GDHitMarkerObjects2.length = 0;


return Number(eventsFunctionContext.returnValue) || 0;
}
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext = {};
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.idToCallbackMap = new Map();
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDObjectObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDObjectObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDRingObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDRingObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDArmObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDArmObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDCenterObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDCenterObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDHitMarkerObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDHitMarkerObjects2= [];


gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
{
{eventsFunctionContext.getObjects("Object")[0]._setSpread(gdjs.evtTools.common.clamp(eventsFunctionContext.getArgument("Value"), 0, eventsFunctionContext.getObjects("Object")[0]._getMaxSpread()))
}
}

}


};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpread = function(Value, parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._instanceContainer;
let scopeInstanceContainer = this._instanceContainer;
var thisObjectList = [this];
var Object = Hashtable.newFrom({Object: thisObjectList});
var thisGDRingObjectsList = [...runtimeScene.getObjects("Ring")];
var GDRingObjects = Hashtable.newFrom({"Ring": thisGDRingObjectsList});
var thisGDArmObjectsList = [...runtimeScene.getObjects("Arm")];
var GDArmObjects = Hashtable.newFrom({"Arm": thisGDArmObjectsList});
var thisGDCenterObjectsList = [...runtimeScene.getObjects("Center")];
var GDCenterObjects = Hashtable.newFrom({"Center": thisGDCenterObjectsList});
var thisGDHitMarkerObjectsList = [...runtimeScene.getObjects("HitMarker")];
var GDHitMarkerObjects = Hashtable.newFrom({"HitMarker": thisGDHitMarkerObjectsList});
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
, "Ring": GDRingObjects
, "Arm": GDArmObjects
, "Center": GDCenterObjects
, "HitMarker": GDHitMarkerObjects
},
  _objectArraysMap: {
"Object": thisObjectList
, "Ring": thisGDRingObjectsList
, "Arm": thisGDArmObjectsList
, "Center": thisGDCenterObjectsList
, "HitMarker": thisGDHitMarkerObjectsList
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Crosshair"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Crosshair"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
if (argName === "Value") return Value;
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDHitMarkerObjects2.length = 0;

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetSpreadContext.GDHitMarkerObjects2.length = 0;


return;
}
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext = {};
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.idToCallbackMap = new Map();
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDObjectObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDObjectObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDRingObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDRingObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDArmObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDArmObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDCenterObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDCenterObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDHitMarkerObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDHitMarkerObjects2= [];


gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
{
{eventsFunctionContext.getObjects("Object")[0]._setHitMarkerTime(eventsFunctionContext.getObjects("Object")[0]._getHitMarkerDuration())
}
}

}


};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarker = function(parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._instanceContainer;
let scopeInstanceContainer = this._instanceContainer;
var thisObjectList = [this];
var Object = Hashtable.newFrom({Object: thisObjectList});
var thisGDRingObjectsList = [...runtimeScene.getObjects("Ring")];
var GDRingObjects = Hashtable.newFrom({"Ring": thisGDRingObjectsList});
var thisGDArmObjectsList = [...runtimeScene.getObjects("Arm")];
var GDArmObjects = Hashtable.newFrom({"Arm": thisGDArmObjectsList});
var thisGDCenterObjectsList = [...runtimeScene.getObjects("Center")];
var GDCenterObjects = Hashtable.newFrom({"Center": thisGDCenterObjectsList});
var thisGDHitMarkerObjectsList = [...runtimeScene.getObjects("HitMarker")];
var GDHitMarkerObjects = Hashtable.newFrom({"HitMarker": thisGDHitMarkerObjectsList});
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
, "Ring": GDRingObjects
, "Arm": GDArmObjects
, "Center": GDCenterObjects
, "HitMarker": GDHitMarkerObjects
},
  _objectArraysMap: {
"Object": thisObjectList
, "Ring": thisGDRingObjectsList
, "Arm": thisGDArmObjectsList
, "Center": thisGDCenterObjectsList
, "HitMarker": thisGDHitMarkerObjectsList
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Crosshair"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Crosshair"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDHitMarkerObjects2.length = 0;

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.ShowHitMarkerContext.GDHitMarkerObjects2.length = 0;


return;
}
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext = {};
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.idToCallbackMap = new Map();
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDObjectObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDObjectObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDRingObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDRingObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDArmObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDArmObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDCenterObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDCenterObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDHitMarkerObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDHitMarkerObjects2= [];


gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !!eventsFunctionContext.getArgument("OnTarget");
}
if (isConditionTrue_0) {
{eventsFunctionContext.getObjects("Object")[0]._setIsOnTarget(true)
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !eventsFunctionContext.getArgument("OnTarget");
}
if (isConditionTrue_0) {
{eventsFunctionContext.getObjects("Object")[0]._setIsOnTarget(false)
}
}

}


};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTarget = function(OnTarget, parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._instanceContainer;
let scopeInstanceContainer = this._instanceContainer;
var thisObjectList = [this];
var Object = Hashtable.newFrom({Object: thisObjectList});
var thisGDRingObjectsList = [...runtimeScene.getObjects("Ring")];
var GDRingObjects = Hashtable.newFrom({"Ring": thisGDRingObjectsList});
var thisGDArmObjectsList = [...runtimeScene.getObjects("Arm")];
var GDArmObjects = Hashtable.newFrom({"Arm": thisGDArmObjectsList});
var thisGDCenterObjectsList = [...runtimeScene.getObjects("Center")];
var GDCenterObjects = Hashtable.newFrom({"Center": thisGDCenterObjectsList});
var thisGDHitMarkerObjectsList = [...runtimeScene.getObjects("HitMarker")];
var GDHitMarkerObjects = Hashtable.newFrom({"HitMarker": thisGDHitMarkerObjectsList});
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
, "Ring": GDRingObjects
, "Arm": GDArmObjects
, "Center": GDCenterObjects
, "HitMarker": GDHitMarkerObjects
},
  _objectArraysMap: {
"Object": thisObjectList
, "Ring": thisGDRingObjectsList
, "Arm": thisGDArmObjectsList
, "Center": thisGDCenterObjectsList
, "HitMarker": thisGDHitMarkerObjectsList
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Crosshair"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Crosshair"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
if (argName === "OnTarget") return OnTarget;
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDHitMarkerObjects2.length = 0;

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetOnTargetContext.GDHitMarkerObjects2.length = 0;


return;
}
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext = {};
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.idToCallbackMap = new Map();
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDObjectObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDObjectObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDRingObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDRingObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDArmObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDArmObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDCenterObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDCenterObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDHitMarkerObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDHitMarkerObjects2= [];


gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = eventsFunctionContext.getObjects("Object")[0]._getIsOnTarget();
}
if (isConditionTrue_0) {
{eventsFunctionContext.returnValue = true;}
}

}


};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTarget = function(parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._instanceContainer;
let scopeInstanceContainer = this._instanceContainer;
var thisObjectList = [this];
var Object = Hashtable.newFrom({Object: thisObjectList});
var thisGDRingObjectsList = [...runtimeScene.getObjects("Ring")];
var GDRingObjects = Hashtable.newFrom({"Ring": thisGDRingObjectsList});
var thisGDArmObjectsList = [...runtimeScene.getObjects("Arm")];
var GDArmObjects = Hashtable.newFrom({"Arm": thisGDArmObjectsList});
var thisGDCenterObjectsList = [...runtimeScene.getObjects("Center")];
var GDCenterObjects = Hashtable.newFrom({"Center": thisGDCenterObjectsList});
var thisGDHitMarkerObjectsList = [...runtimeScene.getObjects("HitMarker")];
var GDHitMarkerObjects = Hashtable.newFrom({"HitMarker": thisGDHitMarkerObjectsList});
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
, "Ring": GDRingObjects
, "Arm": GDArmObjects
, "Center": GDCenterObjects
, "HitMarker": GDHitMarkerObjects
},
  _objectArraysMap: {
"Object": thisObjectList
, "Ring": thisGDRingObjectsList
, "Arm": thisGDArmObjectsList
, "Center": thisGDCenterObjectsList
, "HitMarker": thisGDHitMarkerObjectsList
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Crosshair"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Crosshair"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDHitMarkerObjects2.length = 0;

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.IsOnTargetContext.GDHitMarkerObjects2.length = 0;


return !!eventsFunctionContext.returnValue;
}
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext = {};
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.idToCallbackMap = new Map();
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDObjectObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDObjectObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDRingObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDRingObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDArmObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDArmObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDCenterObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDCenterObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDHitMarkerObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDHitMarkerObjects2= [];


gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
{
{eventsFunctionContext.getObjects("Object")[0]._setColor(eventsFunctionContext.getArgument("Color"))
}
}

}


};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColor = function(Color, parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._instanceContainer;
let scopeInstanceContainer = this._instanceContainer;
var thisObjectList = [this];
var Object = Hashtable.newFrom({Object: thisObjectList});
var thisGDRingObjectsList = [...runtimeScene.getObjects("Ring")];
var GDRingObjects = Hashtable.newFrom({"Ring": thisGDRingObjectsList});
var thisGDArmObjectsList = [...runtimeScene.getObjects("Arm")];
var GDArmObjects = Hashtable.newFrom({"Arm": thisGDArmObjectsList});
var thisGDCenterObjectsList = [...runtimeScene.getObjects("Center")];
var GDCenterObjects = Hashtable.newFrom({"Center": thisGDCenterObjectsList});
var thisGDHitMarkerObjectsList = [...runtimeScene.getObjects("HitMarker")];
var GDHitMarkerObjects = Hashtable.newFrom({"HitMarker": thisGDHitMarkerObjectsList});
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
, "Ring": GDRingObjects
, "Arm": GDArmObjects
, "Center": GDCenterObjects
, "HitMarker": GDHitMarkerObjects
},
  _objectArraysMap: {
"Object": thisObjectList
, "Ring": thisGDRingObjectsList
, "Arm": thisGDArmObjectsList
, "Center": thisGDCenterObjectsList
, "HitMarker": thisGDHitMarkerObjectsList
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Crosshair"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Crosshair"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
if (argName === "Color") return Color;
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDHitMarkerObjects2.length = 0;

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetColorContext.GDHitMarkerObjects2.length = 0;


return;
}
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext = {};
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.idToCallbackMap = new Map();
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDObjectObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDObjectObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDRingObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDRingObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDArmObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDArmObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDCenterObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDCenterObjects2= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDHitMarkerObjects1= [];
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDHitMarkerObjects2= [];


gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !!eventsFunctionContext.getArgument("ShouldFollow");
}
if (isConditionTrue_0) {
{eventsFunctionContext.getObjects("Object")[0]._setFollowCursor(true)
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !eventsFunctionContext.getArgument("ShouldFollow");
}
if (isConditionTrue_0) {
{eventsFunctionContext.getObjects("Object")[0]._setFollowCursor(false)
}
}

}


};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursor = function(ShouldFollow, parentEventsFunctionContext) {

var that = this;
var runtimeScene = this._instanceContainer;
let scopeInstanceContainer = this._instanceContainer;
var thisObjectList = [this];
var Object = Hashtable.newFrom({Object: thisObjectList});
var thisGDRingObjectsList = [...runtimeScene.getObjects("Ring")];
var GDRingObjects = Hashtable.newFrom({"Ring": thisGDRingObjectsList});
var thisGDArmObjectsList = [...runtimeScene.getObjects("Arm")];
var GDArmObjects = Hashtable.newFrom({"Arm": thisGDArmObjectsList});
var thisGDCenterObjectsList = [...runtimeScene.getObjects("Center")];
var GDCenterObjects = Hashtable.newFrom({"Center": thisGDCenterObjectsList});
var thisGDHitMarkerObjectsList = [...runtimeScene.getObjects("HitMarker")];
var GDHitMarkerObjects = Hashtable.newFrom({"HitMarker": thisGDHitMarkerObjectsList});
var eventsFunctionContext = {
  _objectsMap: {
"Object": Object
, "Ring": GDRingObjects
, "Arm": GDArmObjects
, "Center": GDCenterObjects
, "HitMarker": GDHitMarkerObjects
},
  _objectArraysMap: {
"Object": thisObjectList
, "Ring": thisGDRingObjectsList
, "Arm": thisGDArmObjectsList
, "Center": thisGDCenterObjectsList
, "HitMarker": thisGDHitMarkerObjectsList
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("Crosshair"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("Crosshair"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
if (argName === "ShouldFollow") return ShouldFollow;
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDHitMarkerObjects2.length = 0;

gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.eventsList0(runtimeScene, eventsFunctionContext);
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDObjectObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDObjectObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDRingObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDRingObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDArmObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDArmObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDCenterObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDCenterObjects2.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDHitMarkerObjects1.length = 0;
gdjs.evtsExt__Crosshair__Crosshair.Crosshair.prototype.SetFollowCursorContext.GDHitMarkerObjects2.length = 0;


return;
}


gdjs.registerObject("Crosshair::Crosshair", gdjs.evtsExt__Crosshair__Crosshair.Crosshair);
