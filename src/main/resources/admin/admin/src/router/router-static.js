import Vue from 'vue';
//配置路由
import VueRouter from 'vue-router'
Vue.use(VueRouter);
//1.创建组件
import Index from '@/views/index'
import Home from '@/views/home'
import Login from '@/views/login'
import NotFound from '@/views/404'
import UpdatePassword from '@/views/update-password'
import pay from '@/views/pay'
import register from '@/views/register'
import center from '@/views/center'
    import jixiaokaohe from '@/views/modules/jixiaokaohe/list'
    import news from '@/views/modules/news/list'
    import yuangong from '@/views/modules/yuangong/list'
    import qingjiashenqing from '@/views/modules/qingjiashenqing/list'
    import bumen from '@/views/modules/bumen/list'
    import zhiwei from '@/views/modules/zhiwei/list'
    import kaoqinjilu from '@/views/modules/kaoqinjilu/list'
    import peixunguanli from '@/views/modules/peixunguanli/list'
    import peixunjieguo from '@/views/modules/peixunjieguo/list'
    import yuangongxinzi from '@/views/modules/yuangongxinzi/list'
    import newstype from '@/views/modules/newstype/list'


//2.配置路由   注意：名字
export const routes = [{
    path: '/',
    name: '系统首页',
    component: Index,
    children: [{
      // 这里不设置值，是把main作为默认页面
      path: '/',
      name: '系统首页',
      component: Home,
      meta: {icon:'', title:'center', affix: true}
    }, {
      path: '/updatePassword',
      name: '修改密码',
      component: UpdatePassword,
      meta: {icon:'', title:'updatePassword'}
    }, {
      path: '/pay',
      name: '支付',
      component: pay,
      meta: {icon:'', title:'pay'}
    }, {
      path: '/center',
      name: '个人信息',
      component: center,
      meta: {icon:'', title:'center'}
    }
      ,{
	path: '/jixiaokaohe',
        name: '绩效考核',
        component: jixiaokaohe
      }
      ,{
	path: '/news',
        name: '公告信息',
        component: news
      }
      ,{
	path: '/yuangong',
        name: '员工',
        component: yuangong
      }
      ,{
	path: '/qingjiashenqing',
        name: '请假申请',
        component: qingjiashenqing
      }
      ,{
	path: '/bumen',
        name: '部门',
        component: bumen
      }
      ,{
	path: '/zhiwei',
        name: '职位',
        component: zhiwei
      }
      ,{
	path: '/kaoqinjilu',
        name: '考勤记录',
        component: kaoqinjilu
      }
      ,{
	path: '/peixunguanli',
        name: '培训管理',
        component: peixunguanli
      }
      ,{
	path: '/peixunjieguo',
        name: '培训结果',
        component: peixunjieguo
      }
      ,{
	path: '/yuangongxinzi',
        name: '员工薪资',
        component: yuangongxinzi
      }
      ,{
	path: '/newstype',
        name: '公告信息分类',
        component: newstype
      }
    ]
  },
  {
    path: '/login',
    name: 'login',
    component: Login,
    meta: {icon:'', title:'login'}
  },
  {
    path: '/register',
    name: 'register',
    component: register,
    meta: {icon:'', title:'register'}
  },
  {
    path: '*',
    component: NotFound
  }
]
//3.实例化VueRouter  注意：名字
const router = new VueRouter({
  mode: 'hash',
  /*hash模式改为history*/
  routes // （缩写）相当于 routes: routes
})
const originalPush = VueRouter.prototype.push
//修改原型对象中的push方法
VueRouter.prototype.push = function push(location) {
   return originalPush.call(this, location).catch(err => err)
}
export default router;
