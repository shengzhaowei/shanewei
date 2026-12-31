import React from 'react';

// 站内链接。静态站不需要前端路由，就是一个普通的 <a href>。
export const Link = ({ to, ...props }) => <a href={to} {...props} />;
