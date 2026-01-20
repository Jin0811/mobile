module.exports = {
  plugins: {
    'postcss-pxtorem': {
      rootValue: 75, // 设计稿宽度/10，即750px设计稿 -> 75
      propList: ['*'], // 转换所有属性的单位
      selectorBlackList: ['no-rem'], // 忽略带有'no-rem-[className]'类的元素，这些元素内的px不转换
    }
  }
}