const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/cl03325140/client/h5/index.html'
        }
    },
    getProjectName(){
        return {
            projectName: "微信小程序健康管理系统"
        } 
    }
}
export default config
