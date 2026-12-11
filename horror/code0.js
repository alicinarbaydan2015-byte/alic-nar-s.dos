gdjs.Game_32SceneCode = {};
gdjs.Game_32SceneCode.localVariables = [];
gdjs.Game_32SceneCode.idToCallbackMap = new Map();
gdjs.Game_32SceneCode.GDMonsterObjects3_1final = [];

gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects3_1final = [];

gdjs.Game_32SceneCode.GDPlayerObjects3_1final = [];

gdjs.Game_32SceneCode.GDPushableBoxObjects3_1final = [];

gdjs.Game_32SceneCode.GDShootButtonObjects2_1final = [];

gdjs.Game_32SceneCode.GDShootButtonObjects3_3final = [];

gdjs.Game_32SceneCode.GDTerrainObjects3_1final = [];

gdjs.Game_32SceneCode.forEachIndex3 = 0;

gdjs.Game_32SceneCode.forEachObjects3 = [];

gdjs.Game_32SceneCode.forEachTemporary3 = null;

gdjs.Game_32SceneCode.forEachTotalCount3 = 0;

gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects1= [];
gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects2= [];
gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects3= [];
gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects4= [];
gdjs.Game_32SceneCode.GDPushableBoxObjects1= [];
gdjs.Game_32SceneCode.GDPushableBoxObjects2= [];
gdjs.Game_32SceneCode.GDPushableBoxObjects3= [];
gdjs.Game_32SceneCode.GDPushableBoxObjects4= [];
gdjs.Game_32SceneCode.GDMovementJoystickObjects1= [];
gdjs.Game_32SceneCode.GDMovementJoystickObjects2= [];
gdjs.Game_32SceneCode.GDMovementJoystickObjects3= [];
gdjs.Game_32SceneCode.GDMovementJoystickObjects4= [];
gdjs.Game_32SceneCode.GDJumpButtonObjects1= [];
gdjs.Game_32SceneCode.GDJumpButtonObjects2= [];
gdjs.Game_32SceneCode.GDJumpButtonObjects3= [];
gdjs.Game_32SceneCode.GDJumpButtonObjects4= [];
gdjs.Game_32SceneCode.GDPlayerObjects1= [];
gdjs.Game_32SceneCode.GDPlayerObjects2= [];
gdjs.Game_32SceneCode.GDPlayerObjects3= [];
gdjs.Game_32SceneCode.GDPlayerObjects4= [];
gdjs.Game_32SceneCode.GDControlsToggleObjects1= [];
gdjs.Game_32SceneCode.GDControlsToggleObjects2= [];
gdjs.Game_32SceneCode.GDControlsToggleObjects3= [];
gdjs.Game_32SceneCode.GDControlsToggleObjects4= [];
gdjs.Game_32SceneCode.GDMonsterObjects1= [];
gdjs.Game_32SceneCode.GDMonsterObjects2= [];
gdjs.Game_32SceneCode.GDMonsterObjects3= [];
gdjs.Game_32SceneCode.GDMonsterObjects4= [];
gdjs.Game_32SceneCode.GDPathfindingObstacleObjects1= [];
gdjs.Game_32SceneCode.GDPathfindingObstacleObjects2= [];
gdjs.Game_32SceneCode.GDPathfindingObstacleObjects3= [];
gdjs.Game_32SceneCode.GDPathfindingObstacleObjects4= [];
gdjs.Game_32SceneCode.GDgunObjects1= [];
gdjs.Game_32SceneCode.GDgunObjects2= [];
gdjs.Game_32SceneCode.GDgunObjects3= [];
gdjs.Game_32SceneCode.GDgunObjects4= [];
gdjs.Game_32SceneCode.GDCrosshairObjects1= [];
gdjs.Game_32SceneCode.GDCrosshairObjects2= [];
gdjs.Game_32SceneCode.GDCrosshairObjects3= [];
gdjs.Game_32SceneCode.GDCrosshairObjects4= [];
gdjs.Game_32SceneCode.GDShootButtonObjects1= [];
gdjs.Game_32SceneCode.GDShootButtonObjects2= [];
gdjs.Game_32SceneCode.GDShootButtonObjects3= [];
gdjs.Game_32SceneCode.GDShootButtonObjects4= [];
gdjs.Game_32SceneCode.GDHitParticleObjects1= [];
gdjs.Game_32SceneCode.GDHitParticleObjects2= [];
gdjs.Game_32SceneCode.GDHitParticleObjects3= [];
gdjs.Game_32SceneCode.GDHitParticleObjects4= [];
gdjs.Game_32SceneCode.GDFlashlightObjects1= [];
gdjs.Game_32SceneCode.GDFlashlightObjects2= [];
gdjs.Game_32SceneCode.GDFlashlightObjects3= [];
gdjs.Game_32SceneCode.GDFlashlightObjects4= [];
gdjs.Game_32SceneCode.GDTerrainObjects1= [];
gdjs.Game_32SceneCode.GDTerrainObjects2= [];
gdjs.Game_32SceneCode.GDTerrainObjects3= [];
gdjs.Game_32SceneCode.GDTerrainObjects4= [];
gdjs.Game_32SceneCode.GDSkeletonObjects1= [];
gdjs.Game_32SceneCode.GDSkeletonObjects2= [];
gdjs.Game_32SceneCode.GDSkeletonObjects3= [];
gdjs.Game_32SceneCode.GDSkeletonObjects4= [];


gdjs.Game_32SceneCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("JumpButton"), gdjs.Game_32SceneCode.GDJumpButtonObjects2);
gdjs.copyArray(runtimeScene.getObjects("MovementJoystick"), gdjs.Game_32SceneCode.GDMovementJoystickObjects2);
gdjs.copyArray(runtimeScene.getObjects("ShootButton"), gdjs.Game_32SceneCode.GDShootButtonObjects2);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMovementJoystickObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMovementJoystickObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDJumpButtonObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDJumpButtonObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDShootButtonObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDShootButtonObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMovementJoystickObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMovementJoystickObjects2[i].ActivateControl(false, null);
}
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtsExt__CameraShake__SetLayerShakable.func(runtimeScene, true, "Gun Layer", null);
}
{gdjs.evtsExt__CameraShake__SetLayerShakable.func(runtimeScene, true, "Crosshair Layer", null);
}
{gdjs.evtsExt__CameraShake__SetLayerZoomAmplitude.func(runtimeScene, 1.5, "Gun Layer", null);
}
{gdjs.evtsExt__CameraShake__SetLayerZoomAmplitude.func(runtimeScene, 2, "Crosshair Layer", null);
}
}

}


};gdjs.Game_32SceneCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "TapTouch") < 0.25;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.common.distanceBetweenPositions(runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber(), gdjs.evtTools.input.getTouchX(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber(), "MobileControls", 0), gdjs.evtTools.input.getTouchY(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber(), "MobileControls", 0)) < 30);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(4).setBoolean(true);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0);
}
}

}


};gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDControlsToggleObjects2Objects = Hashtable.newFrom({"ControlsToggle": gdjs.Game_32SceneCode.GDControlsToggleObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDObstacle_95959595_95959595Objects2ObjectsGDgdjs_9546Game_959532SceneCode_9546GDPushableBoxObjects2ObjectsGDgdjs_9546Game_959532SceneCode_9546GDMonsterObjects2ObjectsGDgdjs_9546Game_959532SceneCode_9546GDTerrainObjects2Objects = Hashtable.newFrom({"Obstacle__": gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects2, "PushableBox": gdjs.Game_32SceneCode.GDPushableBoxObjects2, "Monster": gdjs.Game_32SceneCode.GDMonsterObjects2, "Terrain": gdjs.Game_32SceneCode.GDTerrainObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDHitParticleObjects2Objects = Hashtable.newFrom({"HitParticle": gdjs.Game_32SceneCode.GDHitParticleObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDMonsterObjects2Objects = Hashtable.newFrom({"Monster": gdjs.Game_32SceneCode.GDMonsterObjects2});
gdjs.Game_32SceneCode.asyncCallback19222140 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Game_32SceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Monster"), gdjs.Game_32SceneCode.GDMonsterObjects3);

{for(var i = 0, len = gdjs.Game_32SceneCode.GDMonsterObjects3.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMonsterObjects3[i].deleteFromScene(runtimeScene);
}
}
gdjs.Game_32SceneCode.localVariables.length = 0;
}
gdjs.Game_32SceneCode.idToCallbackMap.set(19222140, gdjs.Game_32SceneCode.asyncCallback19222140);
gdjs.Game_32SceneCode.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Game_32SceneCode.localVariables);
for (const obj of gdjs.Game_32SceneCode.GDMonsterObjects2) asyncObjectsList.addObject("Monster", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Game_32SceneCode.asyncCallback19222140(runtimeScene, asyncObjectsList)), 19222140, asyncObjectsList);
}
}

}


};gdjs.Game_32SceneCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.getPickedInstancesCount(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDMonsterObjects2Objects) > 0;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDMonsterObjects2 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMonsterObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMonsterObjects2[i].returnVariable(gdjs.Game_32SceneCode.GDMonsterObjects2[i].getVariables().getFromIndex(0)).setString("Dying");
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMonsterObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMonsterObjects2[i].getBehavior("Physics3D").setFixedRotation(false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMonsterObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMonsterObjects2[i].getBehavior("Physics3D").applyImpulse(25 * gdjs.evtTools.common.sign((gdjs.Game_32SceneCode.GDMonsterObjects2[i].getCenterXInScene()) - gdjs.evtsExt__Raycaster3D__IntersectionX.func(runtimeScene, null)), 25 * gdjs.evtTools.common.sign((gdjs.Game_32SceneCode.GDMonsterObjects2[i].getCenterYInScene()) - gdjs.evtsExt__Raycaster3D__IntersectionY.func(runtimeScene, null)), 25 * gdjs.evtTools.common.sign((gdjs.Game_32SceneCode.GDMonsterObjects2[i].getBehavior("Object3D").getCenterZInScene()) - gdjs.evtsExt__Raycaster3D__IntersectionZ.func(runtimeScene, null)), gdjs.evtsExt__Raycaster3D__IntersectionX.func(runtimeScene, null), gdjs.evtsExt__Raycaster3D__IntersectionY.func(runtimeScene, null), gdjs.evtsExt__Raycaster3D__IntersectionZ.func(runtimeScene, null));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMonsterObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMonsterObjects2[i].activateBehavior("Pathfinding", false);
}
}

{ //Subevents
gdjs.Game_32SceneCode.eventsList2(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32SceneCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Monster"), gdjs.Game_32SceneCode.GDMonsterObjects2);
gdjs.copyArray(runtimeScene.getObjects("Obstacle__"), gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects2);
gdjs.copyArray(runtimeScene.getObjects("PushableBox"), gdjs.Game_32SceneCode.GDPushableBoxObjects2);
gdjs.copyArray(runtimeScene.getObjects("Terrain"), gdjs.Game_32SceneCode.GDTerrainObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__Raycaster3D__RaycastFromCameraCenter.func(runtimeScene, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDObstacle_95959595_95959595Objects2ObjectsGDgdjs_9546Game_959532SceneCode_9546GDPushableBoxObjects2ObjectsGDgdjs_9546Game_959532SceneCode_9546GDMonsterObjects2ObjectsGDgdjs_9546Game_959532SceneCode_9546GDTerrainObjects2Objects, 2000, null);
if (isConditionTrue_0) {
gdjs.Game_32SceneCode.GDHitParticleObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDHitParticleObjects2Objects, gdjs.evtsExt__Raycaster3D__IntersectionX.func(runtimeScene, null), gdjs.evtsExt__Raycaster3D__IntersectionY.func(runtimeScene, null), "");
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDHitParticleObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDHitParticleObjects2[i].getBehavior("Object3D").setZ(gdjs.evtsExt__Raycaster3D__IntersectionZ.func(runtimeScene, null));
}
}

{ //Subevents
gdjs.Game_32SceneCode.eventsList3(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32SceneCode.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "ShootCooldown");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasTouchEnded(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber());
if (isConditionTrue_0) {

{ //Subevents
gdjs.Game_32SceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ControlsToggle"), gdjs.Game_32SceneCode.GDControlsToggleObjects2);
gdjs.Game_32SceneCode.GDShootButtonObjects2.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDControlsToggleObjects2Objects, runtimeScene, true, true, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{gdjs.Game_32SceneCode.GDShootButtonObjects2_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{let isConditionTrue_2 = false;
isConditionTrue_2 = false;
{isConditionTrue_2 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Keyboard");
}
if (isConditionTrue_2) {
isConditionTrue_2 = false;
isConditionTrue_2 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
isConditionTrue_1 = isConditionTrue_2;
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
gdjs.Game_32SceneCode.GDShootButtonObjects3.length = 0;

{let isConditionTrue_2 = false;
isConditionTrue_2 = false;
{isConditionTrue_2 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Touch");
}
if (isConditionTrue_2) {
isConditionTrue_2 = false;
{gdjs.Game_32SceneCode.GDShootButtonObjects3_3final.length = 0;
let isConditionTrue_3 = false;
isConditionTrue_2 = false;
{
gdjs.copyArray(runtimeScene.getObjects("ShootButton"), gdjs.Game_32SceneCode.GDShootButtonObjects4);
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDShootButtonObjects4.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDShootButtonObjects4[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_3 = true;
        gdjs.Game_32SceneCode.GDShootButtonObjects4[k] = gdjs.Game_32SceneCode.GDShootButtonObjects4[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDShootButtonObjects4.length = k;
if(isConditionTrue_3) {
    isConditionTrue_2 = true;
    for (let j = 0, jLen = gdjs.Game_32SceneCode.GDShootButtonObjects4.length; j < jLen ; ++j) {
        if ( gdjs.Game_32SceneCode.GDShootButtonObjects3_3final.indexOf(gdjs.Game_32SceneCode.GDShootButtonObjects4[j]) === -1 )
            gdjs.Game_32SceneCode.GDShootButtonObjects3_3final.push(gdjs.Game_32SceneCode.GDShootButtonObjects4[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("ShootButton"), gdjs.Game_32SceneCode.GDShootButtonObjects4);
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDShootButtonObjects4.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDShootButtonObjects4[i].getBehavior("ButtonFSM").IsPressedOutside(null) ) {
        isConditionTrue_3 = true;
        gdjs.Game_32SceneCode.GDShootButtonObjects4[k] = gdjs.Game_32SceneCode.GDShootButtonObjects4[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDShootButtonObjects4.length = k;
if(isConditionTrue_3) {
    isConditionTrue_2 = true;
    for (let j = 0, jLen = gdjs.Game_32SceneCode.GDShootButtonObjects4.length; j < jLen ; ++j) {
        if ( gdjs.Game_32SceneCode.GDShootButtonObjects3_3final.indexOf(gdjs.Game_32SceneCode.GDShootButtonObjects4[j]) === -1 )
            gdjs.Game_32SceneCode.GDShootButtonObjects3_3final.push(gdjs.Game_32SceneCode.GDShootButtonObjects4[j]);
    }
}
}
{
gdjs.copyArray(gdjs.Game_32SceneCode.GDShootButtonObjects3_3final, gdjs.Game_32SceneCode.GDShootButtonObjects3);
}
}
}
isConditionTrue_1 = isConditionTrue_2;
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Game_32SceneCode.GDShootButtonObjects3.length; j < jLen ; ++j) {
        if ( gdjs.Game_32SceneCode.GDShootButtonObjects2_1final.indexOf(gdjs.Game_32SceneCode.GDShootButtonObjects3[j]) === -1 )
            gdjs.Game_32SceneCode.GDShootButtonObjects2_1final.push(gdjs.Game_32SceneCode.GDShootButtonObjects3[j]);
    }
}
}
{
{let isConditionTrue_2 = false;
isConditionTrue_2 = false;
{isConditionTrue_2 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Touch");
}
if (isConditionTrue_2) {
isConditionTrue_2 = false;
{isConditionTrue_2 = runtimeScene.getScene().getVariables().getFromIndex(4).getAsBoolean();
}
}
isConditionTrue_1 = isConditionTrue_2;
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
gdjs.copyArray(gdjs.Game_32SceneCode.GDShootButtonObjects2_1final, gdjs.Game_32SceneCode.GDShootButtonObjects2);
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "ShootCooldown") >= 0.2;
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "ShootCooldown");
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets\\Gunshot.mp3", false, 50, gdjs.randomFloatInRange(0.95, 1.1));
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 0.25, 0, 0.2, null);
}

{ //Subevents
gdjs.Game_32SceneCode.eventsList4(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(4).setBoolean(false);
}
}

}


};gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects3Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects3});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDMonsterObjects3Objects = Hashtable.newFrom({"Monster": gdjs.Game_32SceneCode.GDMonsterObjects3});
gdjs.Game_32SceneCode.eventsList6 = function(runtimeScene) {

};gdjs.Game_32SceneCode.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Game_32SceneCode.GDMonsterObjects2, gdjs.Game_32SceneCode.GDMonsterObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDMonsterObjects3.length;i<l;++i) {
    if ( !(gdjs.Game_32SceneCode.GDMonsterObjects3[i].getBehavior("Pathfinding").pathFound()) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDMonsterObjects3[k] = gdjs.Game_32SceneCode.GDMonsterObjects3[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDMonsterObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDMonsterObjects3 */
gdjs.copyArray(runtimeScene.getObjects("Terrain"), gdjs.Game_32SceneCode.GDTerrainObjects3);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMonsterObjects3.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMonsterObjects3[i].getBehavior("Pathfinding").moveTo(runtimeScene, gdjs.randomInRange((( gdjs.Game_32SceneCode.GDTerrainObjects3.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDTerrainObjects3[0].getAABBLeft()), (( gdjs.Game_32SceneCode.GDTerrainObjects3.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDTerrainObjects3[0].getAABBRight())), gdjs.randomInRange((( gdjs.Game_32SceneCode.GDTerrainObjects3.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDTerrainObjects3[0].getAABBTop()), (( gdjs.Game_32SceneCode.GDTerrainObjects3.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDTerrainObjects3[0].getAABBBottom())));
}
}
}

}


{

/* Reuse gdjs.Game_32SceneCode.GDMonsterObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDMonsterObjects2.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDMonsterObjects2[i].getBehavior("Pathfinding").pathFound() ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDMonsterObjects2[k] = gdjs.Game_32SceneCode.GDMonsterObjects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDMonsterObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDMonsterObjects2 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMonsterObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMonsterObjects2[i].resetTimer("PositionChange");
}
}
}

}


};gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects4Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects4});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDMonsterObjects4Objects = Hashtable.newFrom({"Monster": gdjs.Game_32SceneCode.GDMonsterObjects4});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDObstacle_95959595_95959595Objects4ObjectsGDgdjs_9546Game_959532SceneCode_9546GDPushableBoxObjects4ObjectsGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects4ObjectsGDgdjs_9546Game_959532SceneCode_9546GDTerrainObjects4Objects = Hashtable.newFrom({"Obstacle__": gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects4, "PushableBox": gdjs.Game_32SceneCode.GDPushableBoxObjects4, "Player": gdjs.Game_32SceneCode.GDPlayerObjects4, "Terrain": gdjs.Game_32SceneCode.GDTerrainObjects4});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects4Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects4});
gdjs.Game_32SceneCode.eventsList8 = function(runtimeScene) {

};gdjs.Game_32SceneCode.eventsList9 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(19106604);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Game_32SceneCode.GDMonsterObjects2, gdjs.Game_32SceneCode.GDMonsterObjects3);

{for(var i = 0, len = gdjs.Game_32SceneCode.GDMonsterObjects3.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMonsterObjects3[i].getBehavior("Pathfinding").moveTo(runtimeScene, (gdjs.Game_32SceneCode.GDMonsterObjects3[i].getX()), (gdjs.Game_32SceneCode.GDMonsterObjects3[i].getY()));
}
}
}

}


{


let isConditionTrue_0 = false;
{
/* Reuse gdjs.Game_32SceneCode.GDMonsterObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects2);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMonsterObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMonsterObjects2[i].getBehavior("Physics3D").applyForceTowardPosition(70, (( gdjs.Game_32SceneCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects2[0].getCenterXInScene()), (( gdjs.Game_32SceneCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects2[0].getCenterYInScene()), (gdjs.Game_32SceneCode.GDMonsterObjects2[i].getBehavior("Object3D").getZ()));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMonsterObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMonsterObjects2[i].rotateTowardPosition((( gdjs.Game_32SceneCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects2[0].getCenterXInScene()), (( gdjs.Game_32SceneCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects2[0].getCenterYInScene()), 0, runtimeScene);
}
}
}

}


};gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDMonsterObjects2Objects = Hashtable.newFrom({"Monster": gdjs.Game_32SceneCode.GDMonsterObjects2});
gdjs.Game_32SceneCode.mapOfEmptyGDMonsterObjects = Hashtable.newFrom({"Monster": []});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDMonsterObjects1Objects = Hashtable.newFrom({"Monster": gdjs.Game_32SceneCode.GDMonsterObjects1});
gdjs.Game_32SceneCode.eventsList10 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.common.distanceBetweenPositions(gdjs.Game_32SceneCode.localVariables[0].getFromIndex(0).getAsNumber(), gdjs.Game_32SceneCode.localVariables[0].getFromIndex(1).getAsNumber(), (( gdjs.Game_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects1[0].getCenterXInScene()), (( gdjs.Game_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects1[0].getCenterYInScene())) > 700);
}
if (isConditionTrue_0) {
gdjs.Game_32SceneCode.GDMonsterObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDMonsterObjects1Objects, gdjs.Game_32SceneCode.localVariables[0].getFromIndex(0).getAsNumber(), gdjs.Game_32SceneCode.localVariables[0].getFromIndex(1).getAsNumber(), "");
}
}

}


};gdjs.Game_32SceneCode.eventsList11 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Monster"), gdjs.Game_32SceneCode.GDMonsterObjects2);

for (gdjs.Game_32SceneCode.forEachIndex3 = 0;gdjs.Game_32SceneCode.forEachIndex3 < gdjs.Game_32SceneCode.GDMonsterObjects2.length;++gdjs.Game_32SceneCode.forEachIndex3) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects3);
gdjs.Game_32SceneCode.GDMonsterObjects3.length = 0;


gdjs.Game_32SceneCode.forEachTemporary3 = gdjs.Game_32SceneCode.GDMonsterObjects2[gdjs.Game_32SceneCode.forEachIndex3];
gdjs.Game_32SceneCode.GDMonsterObjects3.push(gdjs.Game_32SceneCode.forEachTemporary3);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDMonsterObjects3.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDMonsterObjects3[i].getVariableString(gdjs.Game_32SceneCode.GDMonsterObjects3[i].getVariables().getFromIndex(0)) == "Chasing" ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDMonsterObjects3[k] = gdjs.Game_32SceneCode.GDMonsterObjects3[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDMonsterObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects3Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDMonsterObjects3Objects, 600, true);
}
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMonsterObjects3.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMonsterObjects3[i].returnVariable(gdjs.Game_32SceneCode.GDMonsterObjects3[i].getVariables().getFromIndex(0)).setString("Patrolling");
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMonsterObjects3.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMonsterObjects3[i].resetTimer("PositionChange");
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Monster"), gdjs.Game_32SceneCode.GDMonsterObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDMonsterObjects2.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDMonsterObjects2[i].getVariableString(gdjs.Game_32SceneCode.GDMonsterObjects2[i].getVariables().getFromIndex(0)) == "Patrolling" ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDMonsterObjects2[k] = gdjs.Game_32SceneCode.GDMonsterObjects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDMonsterObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDMonsterObjects2.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDMonsterObjects2[i].getTimerElapsedTimeInSecondsOrNaN("PositionChange") >= 5 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDMonsterObjects2[k] = gdjs.Game_32SceneCode.GDMonsterObjects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDMonsterObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDMonsterObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects2);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMonsterObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMonsterObjects2[i].getBehavior("Pathfinding").moveTo(runtimeScene, (( gdjs.Game_32SceneCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects2[0].getCenterXInScene()), (( gdjs.Game_32SceneCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects2[0].getCenterYInScene()));
}
}

{ //Subevents
gdjs.Game_32SceneCode.eventsList7(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Monster"), gdjs.Game_32SceneCode.GDMonsterObjects2);

for (gdjs.Game_32SceneCode.forEachIndex3 = 0;gdjs.Game_32SceneCode.forEachIndex3 < gdjs.Game_32SceneCode.GDMonsterObjects2.length;++gdjs.Game_32SceneCode.forEachIndex3) {
gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects3.length = 0;

gdjs.Game_32SceneCode.GDPlayerObjects3.length = 0;

gdjs.Game_32SceneCode.GDPushableBoxObjects3.length = 0;

gdjs.Game_32SceneCode.GDTerrainObjects3.length = 0;

gdjs.Game_32SceneCode.GDMonsterObjects3.length = 0;


gdjs.Game_32SceneCode.forEachTemporary3 = gdjs.Game_32SceneCode.GDMonsterObjects2[gdjs.Game_32SceneCode.forEachIndex3];
gdjs.Game_32SceneCode.GDMonsterObjects3.push(gdjs.Game_32SceneCode.forEachTemporary3);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDMonsterObjects3.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDMonsterObjects3[i].getVariableString(gdjs.Game_32SceneCode.GDMonsterObjects3[i].getVariables().getFromIndex(0)) == "Patrolling" ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDMonsterObjects3[k] = gdjs.Game_32SceneCode.GDMonsterObjects3[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDMonsterObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{gdjs.Game_32SceneCode.GDMonsterObjects3_1final.length = 0;
gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects3_1final.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects3_1final.length = 0;
gdjs.Game_32SceneCode.GDPushableBoxObjects3_1final.length = 0;
gdjs.Game_32SceneCode.GDTerrainObjects3_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.Game_32SceneCode.GDMonsterObjects3, gdjs.Game_32SceneCode.GDMonsterObjects4);

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects4);
isConditionTrue_1 = gdjs.evtTools.object.distanceTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects4Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDMonsterObjects4Objects, 300, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Game_32SceneCode.GDMonsterObjects4.length; j < jLen ; ++j) {
        if ( gdjs.Game_32SceneCode.GDMonsterObjects3_1final.indexOf(gdjs.Game_32SceneCode.GDMonsterObjects4[j]) === -1 )
            gdjs.Game_32SceneCode.GDMonsterObjects3_1final.push(gdjs.Game_32SceneCode.GDMonsterObjects4[j]);
    }
    for (let j = 0, jLen = gdjs.Game_32SceneCode.GDPlayerObjects4.length; j < jLen ; ++j) {
        if ( gdjs.Game_32SceneCode.GDPlayerObjects3_1final.indexOf(gdjs.Game_32SceneCode.GDPlayerObjects4[j]) === -1 )
            gdjs.Game_32SceneCode.GDPlayerObjects3_1final.push(gdjs.Game_32SceneCode.GDPlayerObjects4[j]);
    }
}
}
{
gdjs.copyArray(gdjs.Game_32SceneCode.GDMonsterObjects3, gdjs.Game_32SceneCode.GDMonsterObjects4);

gdjs.copyArray(runtimeScene.getObjects("Obstacle__"), gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects4);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects4);
gdjs.copyArray(runtimeScene.getObjects("PushableBox"), gdjs.Game_32SceneCode.GDPushableBoxObjects4);
gdjs.copyArray(runtimeScene.getObjects("Terrain"), gdjs.Game_32SceneCode.GDTerrainObjects4);
{let isConditionTrue_2 = false;
isConditionTrue_2 = false;
isConditionTrue_2 = gdjs.evtsExt__Raycaster3D__RaycastWithAngle.func(runtimeScene, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDObstacle_95959595_95959595Objects4ObjectsGDgdjs_9546Game_959532SceneCode_9546GDPushableBoxObjects4ObjectsGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects4ObjectsGDgdjs_9546Game_959532SceneCode_9546GDTerrainObjects4Objects, (( gdjs.Game_32SceneCode.GDMonsterObjects4.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDMonsterObjects4[0].getCenterXInScene()), (( gdjs.Game_32SceneCode.GDMonsterObjects4.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDMonsterObjects4[0].getCenterYInScene()), (( gdjs.Game_32SceneCode.GDMonsterObjects4.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDMonsterObjects4[0].getBehavior("Object3D").getCenterZInScene()), (( gdjs.Game_32SceneCode.GDMonsterObjects4.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDMonsterObjects4[0].getAngle()), gdjs.toDegrees(Math.atan(((( gdjs.Game_32SceneCode.GDPlayerObjects4.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects4[0].getBehavior("Object3D").getCenterZInScene()) - (( gdjs.Game_32SceneCode.GDMonsterObjects4.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDMonsterObjects4[0].getBehavior("Object3D").getCenterZInScene())) / (( gdjs.Game_32SceneCode.GDMonsterObjects4.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDMonsterObjects4[0].getDistanceToObject((gdjs.Game_32SceneCode.GDPlayerObjects4.length !== 0 ? gdjs.Game_32SceneCode.GDPlayerObjects4[0] : null))))), 600, null);
if (isConditionTrue_2) {
isConditionTrue_2 = false;
isConditionTrue_2 = gdjs.evtTools.object.getPickedInstancesCount(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects4Objects) > 0;
}
isConditionTrue_1 = isConditionTrue_2;
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Game_32SceneCode.GDMonsterObjects4.length; j < jLen ; ++j) {
        if ( gdjs.Game_32SceneCode.GDMonsterObjects3_1final.indexOf(gdjs.Game_32SceneCode.GDMonsterObjects4[j]) === -1 )
            gdjs.Game_32SceneCode.GDMonsterObjects3_1final.push(gdjs.Game_32SceneCode.GDMonsterObjects4[j]);
    }
    for (let j = 0, jLen = gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects4.length; j < jLen ; ++j) {
        if ( gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects3_1final.indexOf(gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects4[j]) === -1 )
            gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects3_1final.push(gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects4[j]);
    }
    for (let j = 0, jLen = gdjs.Game_32SceneCode.GDPlayerObjects4.length; j < jLen ; ++j) {
        if ( gdjs.Game_32SceneCode.GDPlayerObjects3_1final.indexOf(gdjs.Game_32SceneCode.GDPlayerObjects4[j]) === -1 )
            gdjs.Game_32SceneCode.GDPlayerObjects3_1final.push(gdjs.Game_32SceneCode.GDPlayerObjects4[j]);
    }
    for (let j = 0, jLen = gdjs.Game_32SceneCode.GDPushableBoxObjects4.length; j < jLen ; ++j) {
        if ( gdjs.Game_32SceneCode.GDPushableBoxObjects3_1final.indexOf(gdjs.Game_32SceneCode.GDPushableBoxObjects4[j]) === -1 )
            gdjs.Game_32SceneCode.GDPushableBoxObjects3_1final.push(gdjs.Game_32SceneCode.GDPushableBoxObjects4[j]);
    }
    for (let j = 0, jLen = gdjs.Game_32SceneCode.GDTerrainObjects4.length; j < jLen ; ++j) {
        if ( gdjs.Game_32SceneCode.GDTerrainObjects3_1final.indexOf(gdjs.Game_32SceneCode.GDTerrainObjects4[j]) === -1 )
            gdjs.Game_32SceneCode.GDTerrainObjects3_1final.push(gdjs.Game_32SceneCode.GDTerrainObjects4[j]);
    }
}
}
{
gdjs.copyArray(gdjs.Game_32SceneCode.GDMonsterObjects3_1final, gdjs.Game_32SceneCode.GDMonsterObjects3);
gdjs.copyArray(gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects3_1final, gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects3);
gdjs.copyArray(gdjs.Game_32SceneCode.GDPlayerObjects3_1final, gdjs.Game_32SceneCode.GDPlayerObjects3);
gdjs.copyArray(gdjs.Game_32SceneCode.GDPushableBoxObjects3_1final, gdjs.Game_32SceneCode.GDPushableBoxObjects3);
gdjs.copyArray(gdjs.Game_32SceneCode.GDTerrainObjects3_1final, gdjs.Game_32SceneCode.GDTerrainObjects3);
}
}
}
if (isConditionTrue_0) {
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMonsterObjects3.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMonsterObjects3[i].returnVariable(gdjs.Game_32SceneCode.GDMonsterObjects3[i].getVariables().getFromIndex(0)).setString("Chasing");
}
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Monster"), gdjs.Game_32SceneCode.GDMonsterObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDMonsterObjects2.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDMonsterObjects2[i].getVariableString(gdjs.Game_32SceneCode.GDMonsterObjects2[i].getVariables().getFromIndex(0)) == "Chasing" ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDMonsterObjects2[k] = gdjs.Game_32SceneCode.GDMonsterObjects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDMonsterObjects2.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Game_32SceneCode.eventsList9(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Monster"), gdjs.Game_32SceneCode.GDMonsterObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDMonsterObjects2.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDMonsterObjects2[i].getVariableString(gdjs.Game_32SceneCode.GDMonsterObjects2[i].getVariables().getFromIndex(0)) != "Dying" ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDMonsterObjects2[k] = gdjs.Game_32SceneCode.GDMonsterObjects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDMonsterObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.physics3d.haveObjectsStartedColliding(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects2Objects, "Physics3D", gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDMonsterObjects2Objects, "Physics3D", false);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, gdjs.evtTools.runtimeScene.getSceneName(runtimeScene), false);
}
}

}


{


{
const variables = new gdjs.VariablesContainer();
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("SpawnXPosition", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("SpawnYPosition", variable);
}
gdjs.Game_32SceneCode.localVariables.push(variables);
}
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.getSceneInstancesCount(runtimeScene, gdjs.Game_32SceneCode.mapOfEmptyGDMonsterObjects) < 3;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Terrain"), gdjs.Game_32SceneCode.GDTerrainObjects1);
{gdjs.Game_32SceneCode.localVariables[0].getFromIndex(0).setNumber(gdjs.randomInRange((( gdjs.Game_32SceneCode.GDTerrainObjects1.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDTerrainObjects1[0].getAABBLeft()), (( gdjs.Game_32SceneCode.GDTerrainObjects1.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDTerrainObjects1[0].getAABBRight())));
}
{gdjs.Game_32SceneCode.localVariables[0].getFromIndex(1).setNumber(gdjs.randomInRange((( gdjs.Game_32SceneCode.GDTerrainObjects1.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDTerrainObjects1[0].getAABBTop()), (( gdjs.Game_32SceneCode.GDTerrainObjects1.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDTerrainObjects1[0].getAABBBottom())));
}

{ //Subevents
gdjs.Game_32SceneCode.eventsList10(runtimeScene);} //End of subevents
}
gdjs.Game_32SceneCode.localVariables.pop();

}


};gdjs.Game_32SceneCode.eventsList12 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.Game_32SceneCode.GDControlsToggleObjects1, gdjs.Game_32SceneCode.GDControlsToggleObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDControlsToggleObjects2.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDControlsToggleObjects2[i].IsChecked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDControlsToggleObjects2[k] = gdjs.Game_32SceneCode.GDControlsToggleObjects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDControlsToggleObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("JumpButton"), gdjs.Game_32SceneCode.GDJumpButtonObjects2);
gdjs.copyArray(runtimeScene.getObjects("ShootButton"), gdjs.Game_32SceneCode.GDShootButtonObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Touch");
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDJumpButtonObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDJumpButtonObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDShootButtonObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDShootButtonObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDJumpButtonObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDJumpButtonObjects2[i].activateBehavior("MultitouchButton", true);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDShootButtonObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDShootButtonObjects2[i].activateBehavior("ButtonFSM", true);
}
}
}

}


{

/* Reuse gdjs.Game_32SceneCode.GDControlsToggleObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDControlsToggleObjects1.length;i<l;++i) {
    if ( !(gdjs.Game_32SceneCode.GDControlsToggleObjects1[i].IsChecked(null)) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDControlsToggleObjects1[k] = gdjs.Game_32SceneCode.GDControlsToggleObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDControlsToggleObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("JumpButton"), gdjs.Game_32SceneCode.GDJumpButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("ShootButton"), gdjs.Game_32SceneCode.GDShootButtonObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("Keyboard");
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDJumpButtonObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDJumpButtonObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDShootButtonObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDShootButtonObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDJumpButtonObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDJumpButtonObjects1[i].activateBehavior("MultitouchButton", false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDShootButtonObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDShootButtonObjects1[i].activateBehavior("ButtonFSM", false);
}
}
}

}


};gdjs.Game_32SceneCode.eventsList13 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.systemInfo.hasTouchScreen(runtimeScene);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ControlsToggle"), gdjs.Game_32SceneCode.GDControlsToggleObjects2);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDControlsToggleObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDControlsToggleObjects2[i].SetChecked(true, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ControlsToggle"), gdjs.Game_32SceneCode.GDControlsToggleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDControlsToggleObjects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDControlsToggleObjects1[i].HasJustBeenToggled(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDControlsToggleObjects1[k] = gdjs.Game_32SceneCode.GDControlsToggleObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDControlsToggleObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Game_32SceneCode.eventsList12(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDControlsToggleObjects1Objects = Hashtable.newFrom({"ControlsToggle": gdjs.Game_32SceneCode.GDControlsToggleObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDMovementJoystickObjects2Objects = Hashtable.newFrom({"MovementJoystick": gdjs.Game_32SceneCode.GDMovementJoystickObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDMovementJoystickObjects1Objects = Hashtable.newFrom({"MovementJoystick": gdjs.Game_32SceneCode.GDMovementJoystickObjects1});
gdjs.Game_32SceneCode.eventsList14 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("JumpButton"), gdjs.Game_32SceneCode.GDJumpButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("ShootButton"), gdjs.Game_32SceneCode.GDShootButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDJumpButtonObjects1.length;i<l;++i) {
    if ( !(gdjs.Game_32SceneCode.GDJumpButtonObjects1[i].getBehavior("MultitouchButton").IsPressed(null)) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDJumpButtonObjects1[k] = gdjs.Game_32SceneCode.GDJumpButtonObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDJumpButtonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDShootButtonObjects1.length;i<l;++i) {
    if ( !(gdjs.Game_32SceneCode.GDShootButtonObjects1[i].getBehavior("ButtonFSM").IsPressed(null)) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDShootButtonObjects1[k] = gdjs.Game_32SceneCode.GDShootButtonObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDShootButtonObjects1.length = k;
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(gdjs.evtTools.input.getStartedTouchOrMouseIdentifier(runtimeScene, 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(gdjs.evtTools.input.getTouchX(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber(), "MobileControls", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(gdjs.evtTools.input.getTouchY(runtimeScene, runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber(), "MobileControls", 0));
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "TapTouch");
}
}

}


};gdjs.Game_32SceneCode.eventsList15 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("MovementJoystick"), gdjs.Game_32SceneCode.GDMovementJoystickObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtsExt__SpriteMultitouchJoystick__HasTouchStartedOnScreenSide.func(runtimeScene, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDMovementJoystickObjects1Objects, "Left", null));
if (isConditionTrue_0) {
{gdjs.evtsExt__MousePointerLock__RequestPointerLock.func(runtimeScene, null);
}

{ //Subevents
gdjs.Game_32SceneCode.eventsList14(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32SceneCode.eventsList16 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("MovementJoystick"), gdjs.Game_32SceneCode.GDMovementJoystickObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__HasTouchStartedOnScreenSide.func(runtimeScene, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDMovementJoystickObjects2Objects, "Left", null);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDMovementJoystickObjects2 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDMovementJoystickObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDMovementJoystickObjects2[i].TeleportAndPress(null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.Game_32SceneCode.eventsList15(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32SceneCode.eventsList17 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ControlsToggle"), gdjs.Game_32SceneCode.GDControlsToggleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Touch");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDControlsToggleObjects1Objects, runtimeScene, true, true, true);
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Game_32SceneCode.eventsList16(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDControlsToggleObjects1Objects = Hashtable.newFrom({"ControlsToggle": gdjs.Game_32SceneCode.GDControlsToggleObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDShootButtonObjects1Objects = Hashtable.newFrom({"ShootButton": gdjs.Game_32SceneCode.GDShootButtonObjects1});
gdjs.Game_32SceneCode.eventsList18 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ControlsToggle"), gdjs.Game_32SceneCode.GDControlsToggleObjects1);
gdjs.copyArray(runtimeScene.getObjects("ShootButton"), gdjs.Game_32SceneCode.GDShootButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() == "Keyboard");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDControlsToggleObjects1Objects, runtimeScene, true, true, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDShootButtonObjects1Objects, runtimeScene, true, true, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtsExt__MousePointerLock__isPointerLocked.func(runtimeScene, null));
}
}
}
}
if (isConditionTrue_0) {
{gdjs.evtsExt__MousePointerLock__RequestPointerLock.func(runtimeScene, null);
}
}

}


};gdjs.Game_32SceneCode.eventsList19 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Flashlight"), gdjs.Game_32SceneCode.GDFlashlightObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFlashlightObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFlashlightObjects1[i].setPosition((( gdjs.Game_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects1[0].getXFromAngleAndDistance((( gdjs.Game_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects1[0].getAngle()) - 90, -20)),(( gdjs.Game_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects1[0].getCenterYInScene()));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFlashlightObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFlashlightObjects1[i].getBehavior("Object3D").setZ((( gdjs.Game_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects1[0].getBehavior("Object3D").getCenterZInScene()) + 38);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFlashlightObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFlashlightObjects1[i].getBehavior("Object3D").setRotationY(90 - gdjs.scene3d.camera.getCameraRotationX(runtimeScene, "", 0));
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDFlashlightObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDFlashlightObjects1[i].setAngle((( gdjs.Game_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects1[0].getAngle()));
}
}
}

}


};gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDSkeletonObjects1Objects = Hashtable.newFrom({"Skeleton": gdjs.Game_32SceneCode.GDSkeletonObjects1});
gdjs.Game_32SceneCode.eventsList20 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PathfindingObstacle"), gdjs.Game_32SceneCode.GDPathfindingObstacleObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPathfindingObstacleObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPathfindingObstacleObjects1[i].hide();
}
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "Fogdw", true);
}
{gdjs.evtTools.camera.enableLayerEffect(runtimeScene, "", "FullLight", false);
}

{ //Subevents
gdjs.Game_32SceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


gdjs.Game_32SceneCode.eventsList5(runtimeScene);
}


{


gdjs.Game_32SceneCode.eventsList11(runtimeScene);
}


{


gdjs.Game_32SceneCode.eventsList13(runtimeScene);
}


{


gdjs.Game_32SceneCode.eventsList17(runtimeScene);
}


{


gdjs.Game_32SceneCode.eventsList18(runtimeScene);
}


{


gdjs.Game_32SceneCode.eventsList19(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "dusman") > 3;
if (isConditionTrue_0) {
gdjs.Game_32SceneCode.GDSkeletonObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDSkeletonObjects1Objects, gdjs.randomInRange(-400, 400), gdjs.randomInRange(-400, 400), "");
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Game_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects1.length = 0;
gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects2.length = 0;
gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects3.length = 0;
gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects4.length = 0;
gdjs.Game_32SceneCode.GDPushableBoxObjects1.length = 0;
gdjs.Game_32SceneCode.GDPushableBoxObjects2.length = 0;
gdjs.Game_32SceneCode.GDPushableBoxObjects3.length = 0;
gdjs.Game_32SceneCode.GDPushableBoxObjects4.length = 0;
gdjs.Game_32SceneCode.GDMovementJoystickObjects1.length = 0;
gdjs.Game_32SceneCode.GDMovementJoystickObjects2.length = 0;
gdjs.Game_32SceneCode.GDMovementJoystickObjects3.length = 0;
gdjs.Game_32SceneCode.GDMovementJoystickObjects4.length = 0;
gdjs.Game_32SceneCode.GDJumpButtonObjects1.length = 0;
gdjs.Game_32SceneCode.GDJumpButtonObjects2.length = 0;
gdjs.Game_32SceneCode.GDJumpButtonObjects3.length = 0;
gdjs.Game_32SceneCode.GDJumpButtonObjects4.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects4.length = 0;
gdjs.Game_32SceneCode.GDControlsToggleObjects1.length = 0;
gdjs.Game_32SceneCode.GDControlsToggleObjects2.length = 0;
gdjs.Game_32SceneCode.GDControlsToggleObjects3.length = 0;
gdjs.Game_32SceneCode.GDControlsToggleObjects4.length = 0;
gdjs.Game_32SceneCode.GDMonsterObjects1.length = 0;
gdjs.Game_32SceneCode.GDMonsterObjects2.length = 0;
gdjs.Game_32SceneCode.GDMonsterObjects3.length = 0;
gdjs.Game_32SceneCode.GDMonsterObjects4.length = 0;
gdjs.Game_32SceneCode.GDPathfindingObstacleObjects1.length = 0;
gdjs.Game_32SceneCode.GDPathfindingObstacleObjects2.length = 0;
gdjs.Game_32SceneCode.GDPathfindingObstacleObjects3.length = 0;
gdjs.Game_32SceneCode.GDPathfindingObstacleObjects4.length = 0;
gdjs.Game_32SceneCode.GDgunObjects1.length = 0;
gdjs.Game_32SceneCode.GDgunObjects2.length = 0;
gdjs.Game_32SceneCode.GDgunObjects3.length = 0;
gdjs.Game_32SceneCode.GDgunObjects4.length = 0;
gdjs.Game_32SceneCode.GDCrosshairObjects1.length = 0;
gdjs.Game_32SceneCode.GDCrosshairObjects2.length = 0;
gdjs.Game_32SceneCode.GDCrosshairObjects3.length = 0;
gdjs.Game_32SceneCode.GDCrosshairObjects4.length = 0;
gdjs.Game_32SceneCode.GDShootButtonObjects1.length = 0;
gdjs.Game_32SceneCode.GDShootButtonObjects2.length = 0;
gdjs.Game_32SceneCode.GDShootButtonObjects3.length = 0;
gdjs.Game_32SceneCode.GDShootButtonObjects4.length = 0;
gdjs.Game_32SceneCode.GDHitParticleObjects1.length = 0;
gdjs.Game_32SceneCode.GDHitParticleObjects2.length = 0;
gdjs.Game_32SceneCode.GDHitParticleObjects3.length = 0;
gdjs.Game_32SceneCode.GDHitParticleObjects4.length = 0;
gdjs.Game_32SceneCode.GDFlashlightObjects1.length = 0;
gdjs.Game_32SceneCode.GDFlashlightObjects2.length = 0;
gdjs.Game_32SceneCode.GDFlashlightObjects3.length = 0;
gdjs.Game_32SceneCode.GDFlashlightObjects4.length = 0;
gdjs.Game_32SceneCode.GDTerrainObjects1.length = 0;
gdjs.Game_32SceneCode.GDTerrainObjects2.length = 0;
gdjs.Game_32SceneCode.GDTerrainObjects3.length = 0;
gdjs.Game_32SceneCode.GDTerrainObjects4.length = 0;
gdjs.Game_32SceneCode.GDSkeletonObjects1.length = 0;
gdjs.Game_32SceneCode.GDSkeletonObjects2.length = 0;
gdjs.Game_32SceneCode.GDSkeletonObjects3.length = 0;
gdjs.Game_32SceneCode.GDSkeletonObjects4.length = 0;

gdjs.Game_32SceneCode.eventsList20(runtimeScene);
gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects1.length = 0;
gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects2.length = 0;
gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects3.length = 0;
gdjs.Game_32SceneCode.GDObstacle_9595_9595Objects4.length = 0;
gdjs.Game_32SceneCode.GDPushableBoxObjects1.length = 0;
gdjs.Game_32SceneCode.GDPushableBoxObjects2.length = 0;
gdjs.Game_32SceneCode.GDPushableBoxObjects3.length = 0;
gdjs.Game_32SceneCode.GDPushableBoxObjects4.length = 0;
gdjs.Game_32SceneCode.GDMovementJoystickObjects1.length = 0;
gdjs.Game_32SceneCode.GDMovementJoystickObjects2.length = 0;
gdjs.Game_32SceneCode.GDMovementJoystickObjects3.length = 0;
gdjs.Game_32SceneCode.GDMovementJoystickObjects4.length = 0;
gdjs.Game_32SceneCode.GDJumpButtonObjects1.length = 0;
gdjs.Game_32SceneCode.GDJumpButtonObjects2.length = 0;
gdjs.Game_32SceneCode.GDJumpButtonObjects3.length = 0;
gdjs.Game_32SceneCode.GDJumpButtonObjects4.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects4.length = 0;
gdjs.Game_32SceneCode.GDControlsToggleObjects1.length = 0;
gdjs.Game_32SceneCode.GDControlsToggleObjects2.length = 0;
gdjs.Game_32SceneCode.GDControlsToggleObjects3.length = 0;
gdjs.Game_32SceneCode.GDControlsToggleObjects4.length = 0;
gdjs.Game_32SceneCode.GDMonsterObjects1.length = 0;
gdjs.Game_32SceneCode.GDMonsterObjects2.length = 0;
gdjs.Game_32SceneCode.GDMonsterObjects3.length = 0;
gdjs.Game_32SceneCode.GDMonsterObjects4.length = 0;
gdjs.Game_32SceneCode.GDPathfindingObstacleObjects1.length = 0;
gdjs.Game_32SceneCode.GDPathfindingObstacleObjects2.length = 0;
gdjs.Game_32SceneCode.GDPathfindingObstacleObjects3.length = 0;
gdjs.Game_32SceneCode.GDPathfindingObstacleObjects4.length = 0;
gdjs.Game_32SceneCode.GDgunObjects1.length = 0;
gdjs.Game_32SceneCode.GDgunObjects2.length = 0;
gdjs.Game_32SceneCode.GDgunObjects3.length = 0;
gdjs.Game_32SceneCode.GDgunObjects4.length = 0;
gdjs.Game_32SceneCode.GDCrosshairObjects1.length = 0;
gdjs.Game_32SceneCode.GDCrosshairObjects2.length = 0;
gdjs.Game_32SceneCode.GDCrosshairObjects3.length = 0;
gdjs.Game_32SceneCode.GDCrosshairObjects4.length = 0;
gdjs.Game_32SceneCode.GDShootButtonObjects1.length = 0;
gdjs.Game_32SceneCode.GDShootButtonObjects2.length = 0;
gdjs.Game_32SceneCode.GDShootButtonObjects3.length = 0;
gdjs.Game_32SceneCode.GDShootButtonObjects4.length = 0;
gdjs.Game_32SceneCode.GDHitParticleObjects1.length = 0;
gdjs.Game_32SceneCode.GDHitParticleObjects2.length = 0;
gdjs.Game_32SceneCode.GDHitParticleObjects3.length = 0;
gdjs.Game_32SceneCode.GDHitParticleObjects4.length = 0;
gdjs.Game_32SceneCode.GDFlashlightObjects1.length = 0;
gdjs.Game_32SceneCode.GDFlashlightObjects2.length = 0;
gdjs.Game_32SceneCode.GDFlashlightObjects3.length = 0;
gdjs.Game_32SceneCode.GDFlashlightObjects4.length = 0;
gdjs.Game_32SceneCode.GDTerrainObjects1.length = 0;
gdjs.Game_32SceneCode.GDTerrainObjects2.length = 0;
gdjs.Game_32SceneCode.GDTerrainObjects3.length = 0;
gdjs.Game_32SceneCode.GDTerrainObjects4.length = 0;
gdjs.Game_32SceneCode.GDSkeletonObjects1.length = 0;
gdjs.Game_32SceneCode.GDSkeletonObjects2.length = 0;
gdjs.Game_32SceneCode.GDSkeletonObjects3.length = 0;
gdjs.Game_32SceneCode.GDSkeletonObjects4.length = 0;


return;

}

gdjs['Game_32SceneCode'] = gdjs.Game_32SceneCode;
