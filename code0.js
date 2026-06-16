gdjs.type_45on_95text_95effectCode = {};
gdjs.type_45on_95text_95effectCode.localVariables = [];
gdjs.type_45on_95text_95effectCode.idToCallbackMap = new Map();
gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1= [];
gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects2= [];


gdjs.type_45on_95text_95effectCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("text_display"), gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1);
{for(var i = 0, len = gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1.length ;i < len;++i) {
    gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1[i].resetTimer("TypingSound");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("text_display"), gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1.length;i<l;++i) {
    if ( !(gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1[i].getBehavior("Text_AutoTyping").TypingFinished(null)) ) {
        isConditionTrue_0 = true;
        gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1[k] = gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1[i];
        ++k;
    }
}
gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1.length;i<l;++i) {
    if ( gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1[i].getTimerElapsedTimeInSecondsOrNaN("TypingSound") > 0.05 ) {
        isConditionTrue_0 = true;
        gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1[k] = gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1[i];
        ++k;
    }
}
gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1 */
{gdjs.evtTools.sound.playSound(runtimeScene, "blip.wav", false, 100, 1);
}
{for(var i = 0, len = gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1.length ;i < len;++i) {
    gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1[i].resetTimer("TypingSound");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("text_display"), gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1.length;i<l;++i) {
    if ( gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1[i].getBehavior("Text_AutoTyping").TypingFinished(null) ) {
        isConditionTrue_0 = true;
        gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1[k] = gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1[i];
        ++k;
    }
}
gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.anyKeyPressed(runtimeScene);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1 */
{for(var i = 0, len = gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1.length ;i < len;++i) {
    gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1[i].setString("Whenever you change the text," + gdjs.evtTools.string.newLine() + "the typing starts again!");
}
}
}

}


};

gdjs.type_45on_95text_95effectCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1.length = 0;
gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects2.length = 0;

gdjs.type_45on_95text_95effectCode.eventsList0(runtimeScene);
gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects1.length = 0;
gdjs.type_45on_95text_95effectCode.GDtext_9595displayObjects2.length = 0;


return;

}

gdjs['type_45on_95text_95effectCode'] = gdjs.type_45on_95text_95effectCode;
