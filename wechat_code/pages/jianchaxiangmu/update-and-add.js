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

xiangmumingcheng:"",
    jianchaleixingList:"${column.customize}".split(','),
    jianchaleixingIndex:null,
tupian:"",
jianchajiage:"",
storeupnum: '0',
keyueshijian:"",
yishengzhanghao:"",
yishengxingming:"",
zhuyishixiang:"",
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
const jianchaleixingres = await option('jianchaleixing/jianchaleixing')
    jianchaleixingres.data.unshift('请选择检查类型')
this.setData({
    jianchaleixingList: jianchaleixingres.data
})


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');

for (var o in obj){

if(o=='xiangmumingcheng'){
            this.setData({
                            xiangmumingcheng: obj[o],
        })
        ro.xiangmumingcheng = true;
    continue;
}else{
    }


if(o=='jianchaleixing'){
            this.setData({
                            jianchaleixing: obj[o],
        })
        ro.jianchaleixing = true;
    continue;
}else{
    }


if(o=='tupian'){
            this.setData({
                tupianPath :baseURL+ obj[o].split(",")[0],
        })

        ro.tupian = true;
    continue;
}else{
    }


if(o=='jianchajiage'){
            this.setData({
                            jianchajiage: obj[o],
        })
        ro.jianchajiage = true;
    continue;
}else{
    }


if(o=='storeupnum'){
            this.setData({
                            storeupnum: obj[o],
        })
        ro.storeupnum = true;
    continue;
}else{
    }


if(o=='keyueshijian'){
            this.setData({
                            keyueshijian: obj[o],
        })
        ro.keyueshijian = true;
    continue;
}else{
    }


if(o=='xiangmuneirong'){
            this.setData({
                            xiangmuneirong: obj[o],
        })
        ro.xiangmuneirong = true;
    continue;
}else{
    }


if(o=='zhuyishixiang'){
            this.setData({
                            zhuyishixiang: obj[o],
        })
        ro.zhuyishixiang = true;
    continue;
}else{
    }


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
    jianchaleixingres.data.map((item, index) => {
    if (item == data.jianchaleixing) {
        this.setData({
                jianchaleixingIndex: index,
                jianchaleixing: item
        })
                                                                                                                                                                                                                    }else if (this.data.jianchaleixingList.length == 1) {
        this.setData({
                jianchaleixingIndex: 0,
                jianchaleixing: v
        })
    }
})




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
        xiangmumingcheng: data.xiangmumingcheng,
        tupian:data?.tupian?.split(',')[0],
        tupianPath:baseURL+data?.tupian?.split(',')[0],
        jianchajiage: data.jianchajiage,
        storeupnum: '0',

        keyueshijian: data.keyueshijian,
        xiangmuneirong: data.xiangmuneirong,
        zhuyishixiang: data.zhuyishixiang,
        yishengzhanghao: data.yishengzhanghao,
        yishengxingming: data.yishengxingming,
}
this.data.editStatus? getApp().globalData.editorContent=data.xiangmuneirong:""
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
let yishengzhanghao= getApp().globalData.userInfo.yishengzhanghao
ro.yishengzhanghao=true
this.setData({
        yishengzhanghao,
})
sessionReadArr.push('yishengzhanghao')
let yishengxingming= getApp().globalData.userInfo.yishengxingming
ro.yishengxingming=true
this.setData({
        yishengxingming,
})
sessionReadArr.push('yishengxingming')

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





















async jianchaleixingChange(e) {
const selectedIndex = e.detail.value;
let  jianchaleixing=this.data.jianchaleixingList[selectedIndex]
this.setData({
    jianchaleixingIndex: selectedIndex,
    jianchaleixing
});
},








uploadtupian() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
this.setData({
        tupianPath: tempFilePaths[0]
})
let _this = this;
// 上传网络图片
const baseURL = wx.getStorageSync('baseURL')
wx.uploadFile({
    url: `${baseURL}/file/upload`,
    filePath: res.tempFilePaths[0],
    name: 'file',
    header: {
        'Token': wx.getStorageSync('token')
    },
    success: (uploadFileRes) => {
        let result = JSON.parse(uploadFileRes.data);
        // result.file是上传成功为网络图片的名称
        if (result.code == 0) {
                        this.setData({
                    tupian: 'file/' + result.file
            })
        } else {
            wx.showToast({
                title: result.msg,
                icon: 'none',
                duration: 2000
            });
        }
    }
})

this.setData({
    face: tempFilePaths[0]
});

}
})
},








































zhuyishixiangInput(e) {
this.setData({
    zhuyishixiang: e.detail.value // 每次输入变化时更新文本框的值
});
},























async submit() {
let that = this
var query = wx.createSelectorQuery();
// 在 Page 中的某个方法中调用

query.select('#zhuyishixiang').boundingClientRect();
query.exec(function (res) {
//res就是 所有标签为v1的元素的信息 的数组
that.setData({
    zhuyishixiang: res[0].dataset.info
})
})











const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
xiangmumingcheng: this.data. xiangmumingcheng,
jianchaleixing: this.data. jianchaleixing,
tupian:this.data.tupian?.replace(regex, ""),
jianchajiage: this.data. jianchajiage,
storeupnum: this.data. storeupnum,
keyueshijian: this.data. keyueshijian,
xiangmuneirong: getApp().globalData.editorContent,
yishengzhanghao: this.data. yishengzhanghao,
yishengxingming: this.data. yishengxingming,
zhuyishixiang:this.data. zhuyishixiang,
}
const detailId= getApp().globalData.detailId
const tableName= `jianchaxiangmu`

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















if(this.data.jianchaleixingList[this.data.jianchaleixingIndex]==undefined ){
wx.showToast({
icon: "none",
title: `检查类型不能为空`,
})
return
}

















































let xiangmuneirong=  getApp().globalData.editorContent
ruleForm['xiangmuneirong']=getApp().globalData.editorContent
if(xiangmuneirong==='' ){
wx.showToast({
icon: "none",
title: `项目内容不能为空`,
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
let corssRes = await list(`jianchaxiangmu`, params)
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
await update(`jianchaxiangmu`, ruleForm)
}
else {
await add(`jianchaxiangmu`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`jianchaxiangmu`, ruleForm)
}
else {
await add(`jianchaxiangmu`, ruleForm)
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