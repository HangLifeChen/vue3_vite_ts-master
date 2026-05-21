<template>
    <div v-if="flag">
        <h1 :ref="(el) => (refAttr[0] = el)">尚硅谷</h1>
        <br />
        <input :ref="(el) => (refAttr[1] = el)" type="text" />
    </div>
    <button @click="showLog">点我打印内容</button>
    <br />
    <button @click="showLog2">销毁元素并打印内容</button>
</template>

<script lang="ts" setup>
import { ref, nextTick } from 'vue'

let flag = ref(true)
let refAttr = ref<any[]>([])

function showLog() {
    // 获取元素的值
    console.log(refAttr.value[0].innerText)
    console.log(refAttr.value[1].value)
}

function showLog2() {
    // 元素销毁时，元素引用会被设置为null
    flag.value = false // 销毁所有元素
    // 等待dom元素更新后执行
    nextTick(() => {
        console.log(refAttr.value[0]) // null
        console.log(refAttr.value[1]) // null
    })
}
</script>