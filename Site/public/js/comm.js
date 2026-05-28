
//使用handlebars模板引擎，数据json按模板tempid渲染后写入divid
function setTemp(divid, tempid, json) {
    if (divid == undefined) divid = "#list";
    if (tempid == undefined) tempid = "#temp";
    if (json == undefined) json = data;
    $(divid).html(Handlebars.compile($(tempid).html())(json));
}

// 扩展 jQuery 原型，添加 serializeObject 方法
(function ($) {
    $.fn.extend({
        serializeObject: function () {
            var o = {};
            var a = this.serializeArray();
            $.each(a, function () {
                if (o[this.name]) {
                    if (!o[this.name].push) {
                        o[this.name] = [o[this.name]];
                    }
                    o[this.name].push(this.value || '');
                } else {
                    o[this.name] = this.value || '';
                }
            });
            return o;
        }
    });

})(jQuery)


// 获取当前页面 query string 中的值，如../aa.html?xh=123 时 Request("xh")
function Request(name) {
    var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)");
    var r = window.location.search.substr(1).match(reg);
    if (r != null) return unescape(r[2]); return '';
}


/**
 * 通过 fetch 发起 GET 请求
 * @param {string} url - 请求地址
 * @param {Object} param - 需要拼接的参数对象
 * @param {Function} success - 成功回调函数，接收解析后的数据
 * @param {Function} error - 失败回调函数，接收错误信息
 */
function GetData(url, param, success, error) {
    // 1. 构建查询字符串
    let queryString = '';
    if (param && typeof param === 'object') {
        const params = new URLSearchParams();
        for (const key in param) {
            if (param.hasOwnProperty(key)) {
                params.append(key, param[key]);
            }
        }
        queryString = params.toString();
    }

    // 2. 拼接 URL
    let finalUrl = url;
    if (queryString) {
        // 判断 url 中是否已经包含 '?'
        if (url.indexOf('?') !== -1) {
            // 如果已有 '?'，则使用 '&' 连接
            // 为了防止 url 以 '?' 结尾导致出现 '&&' 或 '&key' 格式错误，通常直接拼接即可，
            // 但更严谨的做法是检查 url 末尾是否已经是 ? 或 &，不过题目要求简单判断是否有 ?
            finalUrl = url + '&' + queryString;
        } else {
            // 如果没有 '?'，则使用 '?' 连接
            finalUrl = url + '?' + queryString;
        }
    }

    // 3. 发起 fetch 请求
    fetch(finalUrl, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json;charset=UTF-8',
            'Authorization': `Bearer ${sessionStorage.getItem('token')}` // 将 JWT 添加到 Authorization 头部
        }
    })
        .then(response => {
            // 检查响应状态码
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json(); // 假设返回的是 JSON 数据
        })
        .then(result => {
            // 调用成功回调
            if (result.code == 0) { //后端返回OK
                if (typeof success === 'function') success(result);
            } else if (result.code == 1) {//登录超时
                alert("登录超时!")
                location = "index.html";
            } else {
                alert(result.message);
                if (typeof error === 'function') error(result);
            }
        })
        .catch(err => {
            // 调用失败回调
            if (typeof error === 'function') {
                error(err);
            }
        });
}


//为匹配的菜单项添加active类
function setActiveMenuItem() {
    const url = new URL(window.location.href);
    const pathname = url.pathname;
    // 提取最后一个/之后的内容作为文件名
    const currentFileName = pathname.split('/').pop();
    $.each( $('#menu >ul > li'),(i, item)=>{
        const linkPathname = new URL($(item).find("a").attr("href"), window.location.origin).pathname;
        const linkFileName = linkPathname.split('/').pop();
        console.log(linkFileName, currentFileName)
       if (linkFileName === currentFileName) {
            $(item).addClass('active');
        }
    });
 }