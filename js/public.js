// js/public.js
window.addEventListener('load',function(){
    const inp = document.querySelector('.inp')
    const searchbtn = document.querySelector('.search-btn')
    const itemArrBox = document.querySelector('.result .item')
    const MP3 = document.querySelector('.musicMp3>.mp3')
    
    function getInfo(txt){
        const res = JSON.parse(localStorage.getItem(inp.value))
        if(res){
            return res
        }else{
            console.log('axios获取请求');
            axios({
                url:'https://v3.alapi.cn/api/music/search',
                params:{
                    token: 'whfhroynapeqsdh5ohawcmkz3ggmk2',
                    keyword: txt
                }
            }).then(result=>{
                const obj = result.data
                localStorage.setItem(inp.value,JSON.stringify(obj))
            })
        }
        
    }
    function getMusicLinks(id){
        const res = JSON.parse(localStorage.getItem(`${id}`))
        if(res){
            alert('加载完成')
            return res
        }else{
            console.log('axios获取请求');
            axios({
                url:'https://v3.alapi.cn/api/music/url',
                params:{
                    token: 'whfhroynapeqsdh5ohawcmkz3ggmk2',
                    id: id
                }
            }).then(result=>{
                const obj = result.data.data
                localStorage.setItem(`${id}`,JSON.stringify(obj))
            })
        }
    }
    searchbtn.addEventListener('click',function(){
        let inpv = inp.value.trim()
        const regRule = /^(?!\d)\S+/;
        const ares = regRule.exec(inpv)
        if(ares === null) { 
            alert('不能以数字开头') 
            return 
        }
        if(inpv === ''){
            alert('请输入')
            return
        }
        const res = getInfo(inpv)
        const resArr = res.data.songs
        const result = resArr.filter((item)=>{ 
            return item.name === inpv
        })
        const {url} = getMusicLinks(result[0].id)
        const mp3Index = url.indexOf('.mp3');
        const mp3Url = mp3Index !== -1 ? url.substring(0, mp3Index + 4) : url;
        MP3.src = mp3Url
        itemArrBox.innerHTML = `
            <li class="item-card">
                <div class="headImg">
                    <img src="${result[0].album.artist.img1v1Url}"/>
                </div>
                <div class="text">
                    <div class="tbox">
                        <div class="songName">${result[0].name}</div>
                        <div class="links">
                            <a href="${mp3Url}" download>下载</a>
                        </div>
                    </div>
                </div>
            </li>
            `
    })
})