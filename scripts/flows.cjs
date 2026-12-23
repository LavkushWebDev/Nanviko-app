// Exercise app event handlers without a device. No browser, network or real profile.
const {mock,React,assert,setId}=require("./native-mocks.cjs")
global.fetch=()=>{throw Error("Unexpected fetch")}
let hooks=[],cursor=0
React.useState=initial=>{
 const i=cursor++
 if(!(i in hooks))hooks[i]=typeof initial==="function"?initial():initial
 return [hooks[i],v=>{hooks[i]=typeof v==="function"?v(hooks[i]):v}]
}
React.useRef=v=>React.useState(()=>({current:v}))[0]
React.useCallback=fn=>fn
React.useDebugValue=()=>{}
React.useSyncExternalStore=(_,read)=>read()
React.useEffect=fn=>fn()
const attempts=[]
mock["@/store/progress"]={record:async(...args)=>{attempts.push(args);return 1}}
mock["expo-router"].router={back(){}}
const {usePrefs}=require("../store/preferences")
const Game=require("../app/game").default
const Quiz=require("../app/quiz").default
const Story=require("../app/story").default
const {Round}=require("../features/Round")
const {Creative}=require("../features/Creative")
function render(component,props){
 cursor=0
 const nodes=[]
 function walk(child){
  if(Array.isArray(child))return child.forEach(walk)
  if(!child?.props)return
  nodes.push(child.props)
  walk(child.props.children)
 }
 walk(component(props))
 return nodes
}
const button=(nodes,label)=>{
 const node=nodes.find(n=>n.label===label)
 assert(node&&!node.disabled,label)
 return node.onPress()
}
async function round(props,next){
 hooks=[]
 for(let i=0;i<5;i++){
  const step=render(Round,props).find(n=>n.choose)
  assert(step.q.options.includes(step.q.answer))
  step.choose(step.q.answer)
  await button(render(Round,props),next+" →")
 }
 const result=render(Round,props).find(n=>n.restart)
 assert.match(result.result,/5 \/ 5/)
 assert.equal(attempts.at(-1)[0],props.code)
 result.restart()
 assert.equal(render(Round,props).find(n=>n.restart).result,"")
}
async function run(){
 for(const lang of ["en","hi"]){
 usePrefs.setState({lang,age:6})
 const next=lang==="en"?"Next":"आगे"
 for(const id of [...require("../data/lessons.json").map(t=>t.id),"daily"]){
  setId(id);await round(Quiz().props,next)
 }
 for(const id of [0,1,2,3,5,6,7,8]){
  setId(String(id));await round(Game().props,next)
 }
 for(let i=0;i<3;i++){
  hooks=[];setId(String(i))
  for(let page=0;page<2;page++)await button(render(Story),next)
  await button(render(Story),lang==="en"?"The end ⭐":"समाप्त ⭐")
  assert.equal(attempts.at(-1)[0],"story"+i)
 }
 }
 usePrefs.setState({lang:"en"})
 hooks=[]
 const draw=()=>render(Creative,{title:"Drawing",memory:false})
 const board=draw().find(n=>n.onResponderGrant)
 board.onResponderGrant({nativeEvent:{locationX:1,locationY:1}})
 board.onResponderMove({nativeEvent:{locationX:10,locationY:20}})
 board.onResponderRelease()
 assert.equal(hooks[4][0].d,"M1 1 l0.1 0 L10 20")
 button(draw(),"Undo");assert.equal(hooks[4].length,0)
 board.onResponderGrant({nativeEvent:{locationX:6,locationY:6}})
 board.onResponderRelease()
 await button(draw(),"Finished")
 assert.equal(attempts.at(-1)[0],"game9")
 hooks=[]
 const cards=()=>render(Creative,{title:"Pairs",memory:true})
 cards()
 for(const fruit of new Set(hooks[0])){
  const indexes=hooks[0].flatMap((x,i)=>x===fruit?[i]:[])
  for(const i of indexes)button(cards(),"Card "+(i+1))
  cards()
  await new Promise(r=>setTimeout(r,700))
 }
 assert.equal(attempts.at(-1)[0],"game4")
 assert.equal(hooks[2].length,6)
 assert.equal(attempts.length,58)
 console.log("Offline handler checks: 16 quiz topics + daily, eight question games and three stories in both languages, plus memory and drawing")
}
run().catch(e=>{console.error(e);process.exitCode=1})


