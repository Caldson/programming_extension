// 需要搭配前置组件activiting_label.css
function getNewsactiviting(e, sy, sm, sd, sh, st, ey, em, ed, eh, et) {
    const l = document.getElementById(e), n = new Date(), end = new Date(ey, em - 1, ed, eh, et), s = new Date(sy, sm - 1, sd, sh, st), t = n >= end ? 'ended' : n >= s && n < end ? 'activiting' : 'unactiviting';
    l.innerText = {ended:`· 活动已结束`,activiting:`· 活动已开始 ${ey}/${em}/${ed} ${eh}:${et}结束`,unactiviting:`· 活动未开始 ${sy}/${sm}/${sd} ${sh}:${st}~${ey}/${em}/${ed} ${eh}:${et}`}[t];
    l.className = t;
}