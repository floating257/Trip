export const getAssetURL = (image) => {
    // 参数1： 相对路径
    return new URL(`../assets/img/${image}`, import.meta.url).href
}

