// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
follow,
faceMatch,
session,
rubbish,
baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
    imgIcon: "../../static/upload.png",
editStatus: false,
baseURL:'',
sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

    yishengzhanghaoIndex: null,
    yishengzhanghaoList: [],
yishengxingming:"",
zixunshijian:"请选择时间",
showzixunshijian:false,
yonghuzhanghao:"",
yonghuxingming:"",
},


/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
let userid
if (options.id) {
this.setData({
editStatus: true
})


}
if(!this.data.userid){
let nowTable = wx.getStorageSync("nowTable");
const res = await session(nowTable)
getApp().globalData.userInfo=res?.data
userid = res?.data.id
}
let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
this.setData({
userid,
refid:id,
baseURL
})
//人脸识别
const yishengzhanghaores = await option('yisheng/yishengzhanghao')
    yishengzhanghaores.data.unshift('请选择医生账号')
this.setData({
    yishengzhanghaoList: yishengzhanghaores.data
})


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');

for (var o in obj){

if(o=='yishengzhanghao'){
            this.setData({
                            yishengzhanghao: obj[o],
        })
        ro.yishengzhanghao = true;
    continue;
}else{
    }


if(o=='yishengxingming'){
            this.setData({
                            yishengxingming: obj[o],
        })
        ro.yishengxingming = true;
    continue;
}else{
    }


if(o=='neirong'){
            this.setData({
                            neirong: obj[o],
        })
        ro.neirong = true;
    continue;
}else{
    }


if(o=='zixunshijian'){
            this.setData({
                            zixunshijian: obj[o],
        })
        ro.zixunshijian = true;
    continue;
}else{
    }


if(o=='yonghuzhanghao'){
            this.setData({
                            yonghuzhanghao: obj[o],
        })
        ro.yonghuzhanghao = true;
    continue;
}else{
    }


if(o=='yonghuxingming'){
            this.setData({
                            yonghuxingming: obj[o],
        })
        ro.yonghuxingming = true;
    continue;
}else{
    }


}
let  statusColumnName=wx.getStorageSync('statusColumnName');
statusColumnName=statusColumnName.replace('[',"").replace(']',"");
this.setData({
ro,
cross:options?.cross,
statusColumnName
})
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList
    yishengzhanghaores.data.map((item, index) => {
    if (item == data.yishengzhanghao) {
        this.setData({
                yishengzhanghaoIndex: index,
                yishengzhanghao: item
        })
                                                        this.getfollow("yisheng","yishengzhanghao",item,"yishengxingming")
                                                                                                                            }else if (this.data.yishengzhanghaoList.length == 1) {
        this.setData({
                yishengzhanghaoIndex: 0,
                yishengzhanghao: v
        })
    }
})




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
        yishengzhanghao: data.yishengzhanghao,
        neirong: data.neirong,
        zixunshijian:utils.getCurrentDate("yMDhms"),
        yonghuzhanghao: data.yonghuzhanghao,
        yonghuxingming: data.yonghuxingming,
        shhf: data.shhf,
}
this.data.editStatus? getApp().globalData.editorContent=data.neirong:""
this.setData(objtemp);

//ss读取
let c = this.data
this.setData({
});

}else {
this.setData({
})
}



// ss读取
let sessionReadArr=[]
let yonghuzhanghao= getApp().globalData.userInfo.yonghuzhanghao
ro.yonghuzhanghao=true
this.setData({
        yonghuzhanghao,
})
sessionReadArr.push('yonghuzhanghao')
let yonghuxingming= getApp().globalData.userInfo.yonghuxingming
ro.yonghuxingming=true
this.setData({
        yonghuxingming,
})
sessionReadArr.push('yonghuxingming')

this.setData({
cross:options?.cross,
ro,
id,
sessionReadArr

})



},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {




this.setData({
    zixunshijian:utils.getCurrentDate("yMDhms")
})




},













async getfollow(refTable, refColumn, refColumnValue, suiColumnName) {
const {
    data
} = await follow(`${refTable}/${refColumn}`, refColumnValue)
let tempObj = {};
tempObj[suiColumnName] = data[suiColumnName];
this.setData(tempObj);
},

async yishengzhanghaoChange(e) {
const selectedIndex = e.detail.value;
let  yishengzhanghao=this.data.yishengzhanghaoList[selectedIndex]
this.setData({
    yishengzhanghaoIndex: selectedIndex,
    yishengzhanghao
});
const {
data
} = await follow('yisheng/yishengzhanghao', yishengzhanghao)
    if(data.yishengxingming){
        this.setData({
                yishengxingming:data.yishengxingming
        })
    }

},
























onzixunshijianTap(){
this.setData({
showzixunshijian: true,
})
},
zixunshijianTap(e) {
this.setData({
zixunshijian: e.detail.data
})

},
























shhfInput(e) {
this.setData({
    shhf: e.detail.value // 每次输入变化时更新文本框的值
});
},







async submit() {
let that = this
var query = wx.createSelectorQuery();




if(this.data.zixunshijian?.includes("请选择") || this.data.zixunshijian==""){
wx.showToast({
icon: "none",
title: `咨询时间不能为空`,
})
return
}




const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
yishengzhanghao: this.data. yishengzhanghao,
yishengxingming: this.data. yishengxingming,
neirong: getApp().globalData.editorContent,
zixunshijian: this.data. zixunshijian,
yonghuzhanghao: this.data. yonghuzhanghao,
yonghuxingming: this.data. yonghuxingming,
}
const detailId= getApp().globalData.detailId
const tableName= `zaixianjiaoliu`

//跨表计算判断
var obj2;
var  ruleForm=obj
obj2 = ruleForm
this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
ruleForm['userid']=getApp().globalData.userInfo.id
var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
const phonePattern = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const mobilePattern = /^(?:\+?86)?1[3-9]\d{9}$/;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const idPattern = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}[\dxX]$/;
const urlPattern = /^(http|https):\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;






if(this.data.yishengzhanghaoList[this.data.yishengzhanghaoIndex]==undefined ){
wx.showToast({
icon: "none",
title: `医生账号不能为空`,
})
return
}























let neirong=  getApp().globalData.editorContent
ruleForm['neirong']=getApp().globalData.editorContent
if(neirong==='' ){
wx.showToast({
icon: "none",
title: `内容不能为空`,
})
return
}







































//更新跨表属性
var crossuserid;
var crossrefid;
var crossoptnum;

if(this.data.cross) {
wx.setStorageSync('crossCleanType', true);
var statusColumnName = wx.getStorageSync('statusColumnName');
var statusColumnValue = wx.getStorageSync('statusColumnValue');
if (statusColumnName != '') {
obj2 = wx.getStorageSync('crossObj');
if (!statusColumnName.startsWith("[")) {
for (var o in obj2) {
if (statusColumnName.includes(o)){
    obj2[o] = statusColumnValue;
}

}
var table = wx.getStorageSync('crossTable');
await update(table, obj2)
} else {

crossuserid =getApp().globalData.userInfo.id
crossrefid =  this.data.id
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
}
}
}
this.data.cross ? (crossrefid = this.data.id, crossuserid =this.data.userid) : ""

if(crossrefid && crossuserid) {
ruleForm['crossuserid'] = this.data.userid
ruleForm['crossrefid'] =this.data.id

this.setData({
ruleForm
})
let params = {
page: 1,
limit: 10,
crossuserid: crossuserid,
crossrefid: crossrefid,
}
const tips = wx.getStorageSync('tips')
let corssRes = await list(`zaixianjiaoliu`, params)
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.match(/\d+/g);
if (corssRes.data.total >= parseInt(crossoptnum)) {
wx.showToast({
icon: "none",
title: tips,
})
wx.removeStorageSync('crossCleanType');
return ;
}
else {


//跨表计算








if (ruleForm.id ) {
await update(`zaixianjiaoliu`, ruleForm)
}
else {
await add(`zaixianjiaoliu`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`zaixianjiaoliu`, ruleForm)
}
else {
await add(`zaixianjiaoliu`, ruleForm)
}
}
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})
const preId = getApp().globalData.detailId

if(table){
let res = await detail(table, preId)
if(res.code==0){
getApp().globalData.detailList = res.data
}

}



wx.navigateBack({
delta: 1,
complete: () => {
// 触发事件通知，传递需要更新的数据
const pages = getCurrentPages();
if (pages.length >= 1) {
const prePage = pages[pages.length - 1];
prePage.onLoad(); //
}
}
})













},

onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})