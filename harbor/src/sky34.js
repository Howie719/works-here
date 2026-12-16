// A shared clock for all six harbours. The fronts turn over slowly and
// remain the same when a save is reopened. Hours in the timetable are local.
const fronts34=[
 [[0,'rain'],[242,'mist'],[467,'clear'],[732,'wind'],[983,'clear'],[1208,'rain']],
 [[0,'rain'],[410,'wind'],[570,'mist'],[676,'clear'],[894,'rain'],[1074,'wind'],[1309,'clear']],
 [[0,'clear'],[218,'wind'],[404,'rain'],[581,'clear'],[776,'wind'],[983,'mist'],[1248,'rain']],
 [[0,'rain'],[178,'clear'],[488,'wind'],[720,'clear'],[917,'rain'],[1148,'mist'],[1390,'wind']],
 [[0,'wind'],[263,'clear'],[522,'rain'],[779,'mist'],[870,'wind'],[1066,'rain'],[1284,'clear']],
 [[0,'clear'],[225,'mist'],[517,'wind'],[700,'rain'],[917,'clear'],[1155,'wind'],[1330,'rain']]
]
function weather34(f){
 const a=fronts34[Math.max(0,(f.cityDay||1)-1)%fronts34.length]
 for(let i=a.length-1;i>0;--i)if(f.minute>=a[i][0])return a[i][1]
 return a[0][1]
}
function sky34(f){
 const next=weather34(f),m=f.minute||0,a=fronts34[Math.max(0,(f.cityDay||1)-1)%fronts34.length]
 let i=a.length-1;while(i>0&&m<a[i][0])i--
 const last=i===0?next:a[i-1][1],k=Math.min(1,Math.max(0,(m-a[i][0])/5)),ease=k*k*(3-2*k)
 const amount=kind=>Number(last===kind)*(1-ease)+Number(next===kind)*ease
 return {now:next,wet:amount('rain'),mist:amount('mist'),wind:amount('wind')}
}
