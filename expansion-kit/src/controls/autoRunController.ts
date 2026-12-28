import { clamp } from "../types";

export interface AutoRunInput {
 /** RUN button is a persistent toggle, not a one-frame impulse. */
 autoRun:boolean;
 /** Virtual joystick: -1..1. x is left/right; y is forward/back. */
 joystickX:number;
 joystickY:number;
 /** Camera yaw in radians. */
 cameraYaw:number;
 /** Optional speed modifier from walk/run state. */
 speedMultiplier?:number;
}
export interface MovementVector { x:number; z:number; magnitude:number; isMoving:boolean; }

/**
 * Free-Fire-style auto-forward movement:
 * - Tap RUN once to keep moving forward without holding the joystick.
 * - Joystick X steers/strafe-controls while auto-run remains active.
 * - Push joystick forward to accelerate direction; pull fully back to reverse.
 * - Releasing the joystick does NOT cancel auto-run.
 *
 * Feed the returned world-space vector into the existing PlayerSystem movement
 * input before its normal acceleration, gravity and collision calculations.
 */
export function resolveAutoRunMovement(input:AutoRunInput):MovementVector {
 const jx=clamp(input.joystickX,-1,1);
 const jy=clamp(input.joystickY,-1,1);
 const hasStick=Math.hypot(jx,jy)>0.12;
 let forward= input.autoRun ? 1 : 0;
 if(hasStick){
   if(jy < -0.45) forward=jy;             // deliberate pull-back can reverse
   else if(jy > 0.12) forward=Math.max(forward,jy);
   else if(!input.autoRun) forward=0;
 }
 const side=hasStick?jx:0;
 const yaw=input.cameraYaw;
 const sin=Math.sin(yaw), cos=Math.cos(yaw);
 // Camera-relative basis: forward=(sin,-cos), right=(cos,sin).
 let x=side*cos+forward*sin;
 let z=side*sin-forward*cos;
 const length=Math.hypot(x,z);
 if(length>1){x/=length;z/=length;}
 const magnitude=clamp(length,0,1)*Math.max(0,input.speedMultiplier??1);
 return {x:x*magnitude,z:z*magnitude,magnitude,isMoving:magnitude>0.001};
}

/** Toggle this state from the RUN button's click handler. */
export function toggleAutoRun(current:boolean):boolean { return !current; }
