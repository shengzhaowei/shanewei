import React from 'react';

// 把一张图包成「孤岛」：props 随 HTML 一起输出，浏览器端按需恢复交互。
// props 必须能转成 JSON，所以这里拦住函数和 JSX，免得交互版悄悄丢内容。
const assertPlain = (value, name) => {
  if (typeof value === 'function' || React.isValidElement(value)) {
    throw new Error(`${name} 的 props 只能是文字、数字、数组和普通对象`);
  }
  if (value && typeof value === 'object') Object.values(value).forEach((item) => assertPlain(item, name));
};

export const island = (name, Component) => (props) => {
  assertPlain(props, name);
  return (
    <div className="ed-figure-island" data-figure={name} data-props={JSON.stringify(props)}>
      <Component {...props} />
    </div>
  );
};
