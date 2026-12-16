import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,n,r}from"./iframe-DbQu2MAR.js";import{i,n as a,r as o}from"./icons-BPwCXyFz.js";import{n as s,t as c}from"./button-BVI4nuN4.js";import{n as l,t as u}from"./status-badge-aqmp5-jr.js";import{n as d,t as f}from"./page-header-J9wK_J9R.js";import{n as p,t as m}from"./alert-D5LZDxVA.js";var h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),p(),s(),a(),l(),d(),h=t(),{check:g,plus:_,screener:v}=o,{authors:y,multiple:b}=i,x=r.meta({title:`Design System/App Chrome/Page header`,component:f,tags:[`autodocs`],args:{title:`Crust formation in slow-proofed sourdough: a thermal imaging approach`,backHref:`#`},argTypes:{status:{control:!1},actions:{control:!1},alert:{control:!1}}}),S=x.story({args:{status:(0,h.jsx)(u,{size:`md`,icon:(0,h.jsx)(y,{"aria-hidden":!0}),children:`Needs review`}),actions:(0,h.jsxs)(c,{children:[(0,h.jsx)(_,{"aria-hidden":!0}),` Start screening`]})}}),C=x.story({args:{status:(0,h.jsx)(u,{size:`md`,tone:`info`,icon:(0,h.jsx)(v,{"aria-hidden":!0}),children:`Alex Rivera`}),actions:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(c,{variant:`secondary`,children:`Unassign`}),(0,h.jsxs)(c,{children:[(0,h.jsx)(g,{"aria-hidden":!0}),` Complete screening`]})]})}}),w=x.story({args:{...C.input.args,alert:(0,h.jsx)(m,{title:`Multiple and/or resurfaced signals`,icon:(0,h.jsx)(b,{"aria-hidden":!0}),onDismiss:()=>{},children:`This submission may contain multiple integrity issues.`})}}),T=x.story({args:{status:(0,h.jsx)(u,{size:`md`,tone:`success`,icon:(0,h.jsx)(y,{"aria-hidden":!0}),children:`No action needed`})}}),E=[`NeedsReview`,`InProgress`,`MultipleSignals`,`Complete`],S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    status: <StatusBadge size="md" icon={<Authors aria-hidden />}>Needs review</StatusBadge>,
    actions: (
      <Button>
        <Plus aria-hidden /> Start screening
      </Button>
    ),
  },
})`,...S.input.parameters?.docs?.source},description:{story:`Nobody has picked it up yet.`,...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    status: (
      <StatusBadge size="md" tone="info" icon={<Screener aria-hidden />}>
        Alex Rivera
      </StatusBadge>
    ),
    actions: (
      <>
        <Button variant="secondary">Unassign</Button>
        <Button>
          <Check aria-hidden /> Complete screening
        </Button>
      </>
    ),
  },
})`,...C.input.parameters?.docs?.source},description:{story:`The person screening it can give it back or finish.`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...InProgress.input.args,
    alert: (
      <Alert
        title="Multiple and/or resurfaced signals"
        icon={<Multiple aria-hidden />}
        onDismiss={() => {}}
      >
        This submission may contain multiple integrity issues.
      </Alert>
    ),
  },
})`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    status: (
      <StatusBadge size="md" tone="success" icon={<Authors aria-hidden />}>
        No action needed
      </StatusBadge>
    ),
  },
})`,...T.input.parameters?.docs?.source},description:{story:`Screening is done, so there's nothing left to press.`,...T.input.parameters?.docs?.description}}}})))()}D();export{T as Complete,C as InProgress,w as MultipleSignals,S as NeedsReview,E as __namedExportsOrder};