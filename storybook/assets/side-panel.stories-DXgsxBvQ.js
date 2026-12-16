import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,I as n,n as r,r as i}from"./iframe-DbQu2MAR.js";import{a,c as o,l as s,n as c,o as l,r as u,s as d,t as f}from"./dist-DGh1PReM.js";import{n as p,t as m}from"./utils-BfzBdSRY.js";import{n as h,r as g}from"./icons-BPwCXyFz.js";import{n as _,t as v}from"./link-D0LPnbcL.js";import{n as y,t as b}from"./button-BVI4nuN4.js";import{n as x,t as S}from"./key-value-list-DV7tYojd.js";import{n as C,t as w}from"./icon-button-DXZNpc5o.js";function T({className:e,title:t,children:n,...r}){let i=g.close;return(0,E.jsxs)(l,{children:[(0,E.jsx)(a,{className:`fixed inset-0 z-40 bg-overlay`}),(0,E.jsxs)(u,{"aria-describedby":void 0,className:m(`fixed inset-y-0 right-0 z-50 w-112 max-w-full overflow-y-auto bg-background p-6 font-sans text-base text-foreground shadow-high outline-none`,e),...r,children:[(0,E.jsxs)(`div`,{className:`mb-6 flex items-start justify-between gap-4`,children:[(0,E.jsx)(d,{className:`text-xl`,children:t}),(0,E.jsx)(c,{asChild:!0,children:(0,E.jsx)(w,{label:`Close`,icon:(0,E.jsx)(i,{})})})]}),n]})]})}var E,D,O;function k(){return(k=e((()=>{n(),s(),p(),C(),h(),E=t(),D=f,O=o,T.__docgenInfo={description:`Shows more about one item without leaving the page. It opens from the right
at 448px wide. The screens use it for reviewer details.`,methods:[],displayName:`SidePanelContent`,props:{title:{required:!0,tsType:{name:`string`},description:`What the panel is about.`}},composes:[`Omit`]}})))()}var A,j,M,N,P,F;function I(){return(I=e((()=>{r(),y(),h(),x(),_(),k(),A=t(),{alert:j,email:M}=g,N=i.meta({title:`Design System/Components/Actions/Side panel`,component:T,tags:[`autodocs`],args:{title:`Reviewer information`}}),P=N.story({render:e=>(0,A.jsxs)(D,{children:[(0,A.jsx)(O,{asChild:!0,children:(0,A.jsx)(b,{variant:`secondary`,children:`View reviewer`})}),(0,A.jsx)(T,{...e,children:(0,A.jsxs)(`div`,{className:`grid gap-8`,children:[(0,A.jsxs)(`div`,{className:`grid gap-2`,children:[(0,A.jsx)(`h3`,{className:`text-lg`,children:`Dr. Robin Castellan`}),(0,A.jsx)(`p`,{children:`Department of Domestic Feline Evolution, Northfield University`}),(0,A.jsx)(v,{href:`mailto:rcastellan@example.edu`,icon:(0,A.jsx)(M,{"aria-hidden":!0}),children:`rcastellan@example.edu`})]}),(0,A.jsxs)(`section`,{className:`border-l-(length:--line-width-strong) border-border-error pl-4`,children:[(0,A.jsx)(`h3`,{className:`text-lg`,children:`About this review`}),(0,A.jsxs)(`p`,{className:`mt-1 mb-4 flex gap-2 text-alert-text`,children:[(0,A.jsx)(j,{"aria-hidden":!0,className:`size-5 shrink-0`}),`This review was completed in 1 hour, 32 minutes`]}),(0,A.jsx)(S,{size:`sm`,items:[{label:`Accepted invitation`,value:`2 March 2024 at 8:15 GMT`},{label:`Review submitted`,value:`2 March 2024 at 9:47 GMT`},{label:`Recommendation`,value:`Accept with no revision`}]})]}),(0,A.jsxs)(`section`,{className:`border-l-(length:--line-width-strong) border-rule pl-4`,children:[(0,A.jsx)(`h3`,{className:`mb-2 text-lg`,children:`Reviewer stats`}),(0,A.jsx)(S,{size:`sm`,items:[{label:`Active since`,value:`23 May 2018`},{label:`Reviews in progress`,value:`32`},{label:`Completed reviews`,value:`100`},{label:`Average turnaround`,value:`3 days, 6 hours`}]})]})]})})]})}),F=[`ReviewerInformation`],P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <SidePanel>
      <SidePanelTrigger asChild>
        <Button variant="secondary">View reviewer</Button>
      </SidePanelTrigger>
      <SidePanelContent {...args}>
        <div className="grid gap-8">
          <div className="grid gap-2">
            <h3 className="text-lg">Dr. Robin Castellan</h3>
            <p>Department of Domestic Feline Evolution, Northfield University</p>
            <Link href="mailto:rcastellan@example.edu" icon={<Email aria-hidden />}>
              rcastellan@example.edu
            </Link>
          </div>
          <section className="border-l-(length:--line-width-strong) border-border-error pl-4">
            <h3 className="text-lg">About this review</h3>
            <p className="mt-1 mb-4 flex gap-2 text-alert-text">
              <AlertIcon aria-hidden className="size-5 shrink-0" />
              This review was completed in 1 hour, 32 minutes
            </p>
            <KeyValueList
              size="sm"
              items={[
                { label: "Accepted invitation", value: "2 March 2024 at 8:15 GMT" },
                { label: "Review submitted", value: "2 March 2024 at 9:47 GMT" },
                { label: "Recommendation", value: "Accept with no revision" },
              ]}
            />
          </section>
          <section className="border-l-(length:--line-width-strong) border-rule pl-4">
            <h3 className="mb-2 text-lg">Reviewer stats</h3>
            <KeyValueList
              size="sm"
              items={[
                { label: "Active since", value: "23 May 2018" },
                { label: "Reviews in progress", value: "32" },
                { label: "Completed reviews", value: "100" },
                { label: "Average turnaround", value: "3 days, 6 hours" },
              ]}
            />
          </section>
        </div>
      </SidePanelContent>
    </SidePanel>
  ),
})`,...P.input.parameters?.docs?.source},description:{story:`From the November 2024 screens. The red text says why the review looks odd.`,...P.input.parameters?.docs?.description}}}})))()}I();export{P as ReviewerInformation,F as __namedExportsOrder};