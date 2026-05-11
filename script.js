// 全局数据 本地存储永久保存
let promoList = JSON.parse(localStorage.getItem("promoList")) || [];
let buyList = JSON.parse(localStorage.getItem("buyList")) || [];

// 临时记录当前操作模式
let nowOperate = "";
let tempData = {};

// 1.录入促销商品
function addPromo(){
    nowOperate = "addPromo";
    document.getElementById("showBox").innerText = 
    "请依次填写商品信息，用逗号隔开\n格式：类型,名称,详情,原价,活动,时间,商家";
    document.getElementById("inputVal").value = "";
}

// 2.查询促销商品
function searchPromo(){
    nowOperate = "searchPromo";
    document.getElementById("showBox").innerText = 
    "输入查询：商家名 或 商品名称";
    document.getElementById("inputVal").value = "";
}

// 3.录入待购商品
function addBuy(){
    nowOperate = "addBuy";
    document.getElementById("showBox").innerText = 
    "格式：商品名称,预算价格";
    document.getElementById("inputVal").value = "";
}

// 4.查看待购清单
function showBuyList(){
    if(buyList.length === 0){
        document.getElementById("showBox").innerText = "暂无待购商品";
        return;
    }
    let str = "📝 待购商品清单：\n";
    let total = 0;
    buyList.forEach((item,idx)=>{
        str += `${idx+1}.${item.name} ｜ 预算：${item.budget}元\n`;
        total += Number(item.budget);
    });
    str += `\n总预算：${total} 元`;
    document.getElementById("showBox").innerText = str;
}

// 5.今日抢购商品
function showTodayGoods(){
    let now = new Date();
    let m = now.getMonth()+1;
    let d = now.getDate();
    let todayStr = `-${m.toString().padStart(2,'0')}-${d.toString().padStart(2,'0')}`;

    let res = "🔥 今日可抢购商品：\n";
    let has = false;
    promoList.forEach(item=>{
        if(item.time.includes(todayStr)){
            has = true;
            res += `【${item.name}】\n商家：${item.shop}\n时间：${item.time}\n活动：${item.activity}\n\n`;
        }
    });
    if(!has) res = "今日暂无抢购商品";
    document.getElementById("showBox").innerText = res;
}

// 6.设置提醒
function setRemind(){
    nowOperate = "remind";
    document.getElementById("showBox").innerText = "输入商品名称，设置提前提醒分钟数\n格式：商品名,提前分钟";
    document.getElementById("inputVal").value = "";
}

// 提交按钮统一处理
function confirmBtn(){
    let val = document.getElementById("inputVal").value.trim();
    if(!val) return;

    if(nowOperate === "addPromo"){
        let arr = val.split(",");
        if(arr.length < 7){
            document.getElementById("showBox").innerText = "格式错误，请按要求填写！";
            return;
        }
        let obj = {
            type:arr[0],
            name:arr[1],
            detail:arr[2],
            price:arr[3],
            activity:arr[4],
            time:arr[5],
            shop:arr[6],
            remind:0
        };
        promoList.push(obj);
        localStorage.setItem("promoList",JSON.stringify(promoList));
        document.getElementById("showBox").innerText = "✅ 促销商品录入成功！";
    }

    if(nowOperate === "searchPromo"){
        let res = "🔍 查询结果：\n";
        let flag = false;
        promoList.forEach(item=>{
            if(item.name.includes(val) || item.shop.includes(val)){
                flag = true;
                res += `商品：${item.name}\n商家：${item.shop}\n原价：${item.price}\n活动：${item.activity}\n时间：${item.time}\n\n`;
            }
        });
        if(!flag) res = "未找到相关商品";
        document.getElementById("showBox").innerText = res;
    }

    if(nowOperate === "addBuy"){
        let arr = val.split(",");
        if(arr.length < 2){
            document.getElementById("showBox").innerText = "格式错误！";
            return;
        }
        buyList.push({
            name:arr[0],
            budget:arr[1]
        });
        localStorage.setItem("buyList",JSON.stringify(buyList));
        document.getElementById("showBox").innerText = "✅ 待购商品添加成功！";
    }

    if(nowOperate === "remind"){
        let arr = val.split(",");
        if(arr.length < 2) return;
        let goodsName = arr[0];
        let min = arr[1];
        let find = false;
        promoList.forEach(item=>{
            if(item.name === goodsName){
                item.remind = min;
                find = true;
            }
        });
        if(find){
            localStorage.setItem("promoList",JSON.stringify(promoList));
            document.getElementById("showBox").innerText = `✅ 已为【${goodsName}】设置提前${min}分钟提醒`;
        }else{
            document.getElementById("showBox").innerText = "未找到该商品";
        }
    }
}