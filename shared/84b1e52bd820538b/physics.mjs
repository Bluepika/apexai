import {engineBuild,bindPhysics,createVehicleRegistry} from "../engine/d94d2dab72010a38/engine.mjs"
export * from "../engine/d94d2dab72010a38/engine.mjs"
import v0,{vehicleBuild as b0} from "../vehicles/ferrari-296-gtb/4d2ec5539d6e7d92/vehicle.mjs"
import v1,{vehicleBuild as b1} from "../vehicles/mclaren-720s/42f7c07b21af4826/vehicle.mjs"
import v2,{vehicleBuild as b2} from "../vehicles/lamborghini-huracn-sto-n-a/b1ae5cf1159ff807/vehicle.mjs"
import v3,{vehicleBuild as b3} from "../vehicles/porsche-911-gt3-992-2/e60f01c71f124693/vehicle.mjs"
const parts=[b0,b1,b2,b3]
const ids=["4d2ec5539d6e7d92","42f7c07b21af4826","b1ae5cf1159ff807","e60f01c71f124693"]
if(engineBuild.id!=="d94d2dab72010a38"||parts.some((p,i)=>p.id!==ids[i]))throw Error("Physics component mismatch")
const registry=createVehicleRegistry([v0,v1,v2,v3])
export const {physicsBuild,vehicleBuilds,vehicles,getVehicle,classicCars,initPhysics,createDynamics,createGrid}=bindPhysics(registry,"84b1e52bd820538b",parts)
