const api_key="6b6484617c0140ffaba114841260907"
const url="https://api.weatherapi.com/v1//current.json?key=3d1459b9aa7e4537862174434260907&q=tokyo"



const checkWeather=async()=>{
    const city=inp1.value
    const url=`https://api.weatherapi.com/v1//current.json?key=3d1459b9aa7e4537862174434260907&q=${city}`
    const response=await fetch(url)
    const data=await response.json()
    console.log(data)
    wtext.textContent=data.current.condition.text
    wicon.src=data.current.condition.icon

}