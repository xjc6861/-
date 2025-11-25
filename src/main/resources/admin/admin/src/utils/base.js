const base = {
    get() {
        return {
            url : "http://localhost:8080/springboot5nfr806b/",
            name: "springboot5nfr806b",
            // 退出到首页链接
            indexUrl: ''
        };
    },
    getProjectName(){
        return {
            projectName: "基于springboot+vue框架的企业人事管理系统"
        } 
    }
}
export default base
