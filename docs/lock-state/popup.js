import {Storage} from './storage.js'
const button=document.getElementById('toggle')
async function render(){button.textContent=await Storage.isLocked()?'Unlock sample':'Lock sample'}
button.onclick=async()=>{await Storage.setLocked(!(await Storage.isLocked()));await render()}
render()
