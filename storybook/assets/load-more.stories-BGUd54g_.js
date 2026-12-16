import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{E as n,I as r,n as i,r as a}from"./iframe-DbQu2MAR.js";import{n as o,t as s}from"./load-more-BbVgEb-q.js";var c,l,u,d,f,p;function m(){return(m=t((()=>{c=e(r(),1),i(),o(),l=n(),u=a.meta({title:`Design System/Components/Navigation/Load more`,component:s,tags:[`autodocs`],args:{shown:25,total:146,noun:`submissions`}}),d=u.story({render:function(e){let[t,n]=c.useState(e.shown);return(0,l.jsx)(s,{...e,shown:t,onLoadMore:()=>n(Math.min(t+25,e.total))})}}),f=u.story({args:{shown:146}}),p=[`Default`,`EverythingShown`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function Render(args) {
    const [shown, setShown] = React.useState(args.shown);
    return (
      <LoadMore
        {...args}
        shown={shown}
        onLoadMore={() => setShown(Math.min(shown + 25, args.total))}
      />
    );
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({ args: { shown: 146 } })`,...f.input.parameters?.docs?.source}}}})))()}m();export{d as Default,f as EverythingShown,p as __namedExportsOrder};