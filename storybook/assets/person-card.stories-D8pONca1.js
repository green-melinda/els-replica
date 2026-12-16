import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,n,r}from"./iframe-DbQu2MAR.js";import{i,n as a}from"./icons-BPwCXyFz.js";import{n as o,t as s}from"./button-BVI4nuN4.js";import{n as c,t as l}from"./status-badge-aqmp5-jr.js";import{n as u,t as d}from"./person-card-BweXg4Xy.js";var f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),o(),a(),u(),c(),f=t(),p=i.editors,m=r.meta({title:`Design System/Components/Layout and structure/Person card`,component:d,tags:[`autodocs`],args:{role:`Reviewer`,decision:`Accept with minor revision`,name:`Robin Castellan`,affiliations:[`Northfield University`],email:`rcastellan@example.edu`},argTypes:{badge:{control:!1},action:{control:!1}}}),h=m.story(),g=m.story({args:{decision:`In progress`,inProgress:!0}}),_=m.story({args:{role:`Handling editor`,decision:void 0,name:`Tomas Lindqvist`,affiliations:[],email:`tlindqvist@example.edu`,badge:(0,f.jsx)(l,{size:`md`,tone:`error`,icon:(0,f.jsx)(p,{"aria-hidden":!0}),children:`Editor is author`})}}),v=m.story({args:{action:(0,f.jsx)(s,{size:`sm`,variant:`secondary`,children:`About this review`})}}),y=[`Reviewer`,`InProgress`,`EditorWithProblem`,`WithAction`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story()`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({ args: { decision: "In progress", inProgress: true } })`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    role: "Handling editor",
    decision: undefined,
    name: "Tomas Lindqvist",
    affiliations: [],
    email: "tlindqvist@example.edu",
    badge: (
      <StatusBadge size="md" tone="error" icon={<Editors aria-hidden />}>
        Editor is author
      </StatusBadge>
    ),
  },
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    action: (
      <Button size="sm" variant="secondary">
        About this review
      </Button>
    ),
  },
})`,...v.input.parameters?.docs?.source}}}})))()}b();export{_ as EditorWithProblem,g as InProgress,h as Reviewer,v as WithAction,y as __namedExportsOrder};