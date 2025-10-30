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

yonghuzhanghao:"",
yonghuxingming:"",
jihuamingcheng:"",
kaishishijian:"请选择日期",
jieshushijian:"请选择日期",
jihuajianjie:"",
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


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');

for (var o in obj){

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


if(o=='jihuamingcheng'){
            this.setData({
                            jihuamingcheng: obj[o],
        })
        ro.jihuamingcheng = true;
    continue;
}else{
    }


if(o=='kaishishijian'){
            this.setData({
                            kaishishijian: obj[o],
        })
        ro.kaishishijian = true;
    continue;
}else{
    }


if(o=='jieshushijian'){
            this.setData({
                            jieshushijian: obj[o],
        })
        ro.jieshushijian = true;
    continue;
}else{
    }


if(o=='jihuajianjie'){
            this.setData({
                            jihuajianjie: obj[o],
        })
        ro.jihuajianjie = true;
    continue;
}else{
    }


if(o=='jihuaneirong'){
            this.setData({
                            jihuaneirong: obj[o],
        })
        ro.jihuaneirong = true;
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


const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
        yonghuzhanghao: data.yonghuzhanghao,
        yonghuxingming: data.yonghuxingming,
        jihuamingcheng: data.jihuamingcheng,
        kaishishijian: data.kaishishijian,
        jieshushijian: data.jieshushijian,
        jihuajianjie: data.jihuajianjie,
        jihuaneirong: data.jihuaneirong,
}
this.data.editStatus? getApp().globalData.editorContent=data.jihuaneirong:""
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







},





































kaishishijianChange(e) {
this.setData({
kaishishijian: e.detail.value
})
},








jieshushijianChange(e) {
this.setData({
jieshushijian: e.detail.value
})
},








jihuajianjieInput(e) {
this.setData({
    jihuajianjie: e.detail.value // 每次输入变化时更新文本框的值
});
},















async submit() {
let that = this
var query = wx.createSelectorQuery();
// 在 Page 中的某个方法中调用

query.select('#jihuajianjie').boundingClientRect();
query.exec(function (res) {
//res就是 所有标签为v1的元素的信息 的数组
that.setData({
    jihuajianjie: res[0].dataset.info
})
})




if(this.data.kaishishijian?.includes("请选择") || this.data.kaishishijian==""){
wx.showToast({
icon: "none",
title: `开始时间不能为空`,
})
return
}

if(this.data.jieshushijian?.includes("请选择") || this.data.jieshushijian==""){
wx.showToast({
icon: "none",
title: `结束时间不能为空`,
})
return
}



const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
yonghuzhanghao: this.data. yonghuzhanghao,
yonghuxingming: this.data. yonghuxingming,
jihuamingcheng: this.data. jihuamingcheng,
kaishishijian: this.data. kaishishijian,
jieshushijian: this.data. jieshushijian,
jihuaneirong: getApp().globalData.editorContent,
jihuajianjie:this.data. jihuajianjie,
}
const detailId= getApp().globalData.detailId
const tableName= `jiankangjihua`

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
































































let jihuaneirong=  getApp().globalData.editorContent
ruleForm['jihuaneirong']=getApp().globalData.editorContent
if(jihuaneirong==='' ){
wx.showToast({
icon: "none",
title: `计划内容不能为空`,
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
let corssRes = await list(`jiankangjihua`, params)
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
await update(`jiankangjihua`, ruleForm)
}
else {
await add(`jiankangjihua`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`jiankangjihua`, ruleForm)
}
else {
await add(`jiankangjihua`, ruleForm)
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