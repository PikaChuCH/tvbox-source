// ============================================================
// TVBox / 影视仓 JS 爬虫起步模板（drpy 规则格式）
// ============================================================
// 这是什么：
// 一个站 = 一个这样的 JS 文件。你把目标站的“规律”填进下面的
// rule 对象，TVBox 就能按这些规律去目标站抓分类、列表、详情、
// 搜索和播放地址。这就是“真原创”路线 B 的最小骨架。
//
// 怎么改（总览，细节看每个字段上面的注释）：
// 1. 先改 host：换成你的目标站域名
// 2. 再改 url / searchUrl：分类页、搜索页的网址规律
// 3. 再改 class_parse / 一级 / 二级 / 搜索里的“选择器”：
// 告诉程序去网页的哪个位置抠标题、海报、链接
// （找选择器的方法看同目录 README.md 第 1 步）
// 4. 最后改 lazy：播放页怎么抠出真实的 m3u8 地址
// （文件下方给了 3 个最常见示例，默认启用示例 1）
//
// 占位符约定：
// 凡是写着「待填：……」的地方，都是必须按你的目标站改的。
// 没改就直接跑，大概率分类为空或播放失败，先别怀疑模板坏了。
//
// 默认示例值说明：
// 一级 / 二级 / 搜索里的选择器，给的是“苹果CMS 风格站”的
// 常见默认值。你的目标站如果也是苹果CMS搭的，可能改个域名
// 就能跑；和你的站结构对不上，就按 README 的方法改选择器。
// ============================================================

var rule = {
// ---------- 站点基本信息 ----------

// title：站点在 TVBox 里显示的名字，随便起，自己认得就行
title: '我的原创站',

// host：目标站首页地址，只写到域名，不要带后面的路径
// 换成你的目标站，例如 https://www.example.com
host: 'https://你的目标站域名',

// homeUrl：打开这个站时默认先加载哪个页面，一般是首页或某个列表页
// 相对 host 写即可。不确定就先写 '/'
homeUrl: '/',

// headers：请求头。很多站不带浏览器 UA 会直接拒绝或返回空白，
// 先用下面这个默认值；播放要 referer 的情况看 README 常见失败原因
headers: {
'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
// 'Referer': 'https://你的目标站域名/' // 待填：目标站查来源时才需要打开这一行
},

// timeout：单个请求超时（毫秒），网络慢就调大
timeout: 5000,

// ---------- 网址规律 ----------

// url：分类页网址规律，这是最关键的一行
// fyclass 会被替换成分类 id，fypage 会被替换成页码
// 怎么找：在目标站依次点两个分类、再翻一页，对比网址变化
// 苹果CMS 常见格式就是下面这个默认值
// 按你的目标站实际网址改
url: '/index.php/vod/show/id/fyclass/page/fypage.html',

// searchUrl：搜索页网址规律
// ** 会被替换成搜索关键词，fypage 是搜索结果页码
// 在目标站搜一次，对着浏览器地址栏改
searchUrl: '/index.php/vod/search/page/fypage/wd/**.html',

// searchable：是否支持搜索。0=不支持，1=支持，2=支持（快速搜索模式，先用 2）
searchable: 2,

// quickSearch：是否支持快速搜索（在别的站详情页顺带搜本站），先填 0
quickSearch: 0,

// filterable：是否支持分类页筛选（年份/地区等）。0=不支持，先填 0，
// 等基本功能跑通了再回来加筛选，不要一上来就全开
filterable: 0,

// ---------- 分类怎么抓 ----------

// class_parse：从哪个页面、按什么选择器抠出分类列表
// 格式：'列表页地址;分类项选择器;分类名&&Text;分类链接&&href;分类id的正则'
// 最后一段正则 \/(\d+)\.html$ 是从分类链接里抠出数字 id
// 选择器按你的站导航栏结构改；苹果CMS 默认值如下
class_parse: '.navbar-nav li:gt(0):lt(7);a&&Text;a&&href;/(\\d+)\\.html',

// ---------- 列表页怎么抓（一级） ----------

// 一级：分类页里每一部片怎么抠
// 格式：'每部片的容器选择器;标题;海报图片;备注(如更新到第几集);详情链接'
// 每一项里 && 后面是取什么：Text=文字，href=链接，src=图片地址，
// data-original 是懒加载图片的真实地址（很多站海报要用这个）
// 和你的站结构对不上就按 README 改；苹果CMS 默认值如下
一级: '.module-item;.module-poster-item-title&&Text;.lazyload&&data-original;.module-item-note&&Text;a&&href',

// ---------- 详情页怎么抓（二级） ----------

// 二级：点开一部片后，详情页怎么抠
// title 标题（可写两个选择器，用; 分开：主标题;副标题/别名）
// img 海报
// desc 评分/年份/地区等，可按需增减，格式同 title
// 内容 简介
// tabs 播放线路的标签（第几个选择器对应第几条线路）
// lists 每条线路下的选集列表，#id 会被替换成线路序号，
// 所以多线路不用一条条写
// 和你的站结构对不上就按 README 改；苹果CMS 默认值如下
二级: {
title: 'h1&&Text;.module-info-tag&&Text',
img: '.lazyload&&data-original',
desc: '.module-info-item:eq(0)&&Text;.module-info-item:eq(1)&&Text;.module-info-item:eq(2)&&Text',
内容: '.module-info-introduction&&Text',
tabs: '.module-tab-item',
lists: '.module-play-list:eq(#id) a'
},

// ---------- 搜索结果怎么抓 ----------

// 搜索：搜索结果页每一部片怎么抠，格式和“一级”一样
// 很多站搜索页和列表页结构不同，要单独写；结构一样就填 '*'
// 表示和一级相同。先用 '*' 跑通，不对再单独写
搜索: '*',

// ---------- 播放怎么抓 ----------

// play_parse：true 表示播放地址要靠下面的 lazy 函数去解析
// （绝大多数站都要解析，先填 true）
play_parse: true,

// ============================================================
// lazy：播放解析函数 —— 真原创最核心、也最容易坏的一段
// 作用：TVBox 把“播放页地址”交给它，它返回真实播放地址
// （一般是.m3u8 或.mp4 的直链）
//
// 下面有 3 个最常见的示例，按你的目标站情况三选一：
//
// 页面脚本里直接就有 m3u8 地址（默认启用这个）
// 适用：打开播放页，右键查看源代码，搜 ".m3u8" 能直接搜到
// 做法：用正则把第一个 m3u8 地址抠出来返回
//
// player_aaaa 变量里有 url（苹果CMS 播放页最常见）
// 适用：查看源代码能搜到 player_aaaa，里面有 "url":"..."
// 把 lazy 换成下面这段：
// ------------------------------------------------------------
// lazy: $js.toString(() => {
// try {
// let html = request(input); // input 是播放页地址
// let m = html.match(/player_aaaa\s*=\s*(\{.*?\})/);
// if (m) {
// let info = JSON.parse(m[1]);
// let url = info.url || '';
// // 有些站 url 是加密/编码过的，info.encrypt 会标明：
// // 1=unescape 解码，2=base64 解码，按需打开下面两行
// // if (info.encrypt === 1) url = unescape(url);
// // if (info.encrypt === 2) url = CryptoJS.enc.Utf8.stringify(CryptoJS.enc.Base64.parse(url));
// if (url) return url;
//}
//} catch (e) {}
// return input; // 实在抠不到就原样返回，交给 App 的嗅探兜底
//}),
// ------------------------------------------------------------
//
// 要二次请求接口才能拿到地址
// 适用：播放页本身没有地址，页面里的 JS 还要再请求一个接口
// （F12 → 网络里能看到类似 /api/?url=xxx 的请求）
// 把 lazy 换成下面这段（接口地址和参数按 F12 里看到的改）：
// ------------------------------------------------------------
// lazy: $js.toString(() => {
// try {
// // 待填：换成你在 F12 网络面板里看到的那个接口
// let api = 'https://你的目标站域名/api/接口路径?url=' + encodeURIComponent(input);
// let res = request(api, {
// headers: { 'Referer': 'https://你的目标站域名/'} // 接口常查 referer
//});
// let data = JSON.parse(res);
// if (data && data.url) return data.url; // 待填：字段名按接口实际返回改
//} catch (e) {}
// return input;
//}),
// ------------------------------------------------------------
// ============================================================

// 正则提取页面里的第一个 m3u8
lazy: $js.toString(() => {
try {
let html = request(input); // input 是 TVBox 传进来的播放页地址
let m = html.match(/https?:\/\/[^\s"'\\]+\.m3u8[^\s"'\\]*/);
if (m) return m[0];
} catch (e) {}
return input; // 抠不到就原样返回，交给 App 自带嗅探兜底，不要直接报错
}),

// limit：详情页请求的并发/次数限制，保持默认 6 即可
limit: 6
};
