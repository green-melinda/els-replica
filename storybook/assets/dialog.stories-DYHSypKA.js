import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,I as n,n as r,r as i}from"./iframe-DbQu2MAR.js";import{n as a,t as o}from"./select-MTHzRuBu.js";import{a as s,c,i as l,l as u,n as d,o as f,r as p,s as m,t as h}from"./dist-DGh1PReM.js";import{n as g,t as _}from"./utils-BfzBdSRY.js";import{n as v,r as y}from"./icons-BPwCXyFz.js";import{n as b,t as x}from"./button-BVI4nuN4.js";import{n as S,t as C}from"./icon-button-DXZNpc5o.js";import{n as w,t as T}from"./text-area-B3G4aA3G.js";function E({className:e,title:t,description:n,footer:r,children:i,...a}){let o=y.close;return(0,D.jsxs)(f,{children:[(0,D.jsx)(s,{className:`fixed inset-0 z-40 bg-overlay`}),(0,D.jsxs)(p,{...n?{}:{"aria-describedby":void 0},className:_(`fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-151 -translate-1/2 flex-col bg-background font-sans text-base text-foreground shadow-high outline-none`,e),...a,children:[(0,D.jsxs)(`div`,{className:`px-6 pt-6 pb-3 pr-16`,children:[(0,D.jsx)(m,{className:`text-xl`,children:t}),n&&(0,D.jsx)(l,{className:`mt-1 text-lg`,children:n})]}),i&&(0,D.jsx)(`div`,{className:`overflow-y-auto px-6 py-2`,children:i}),r&&(0,D.jsx)(`div`,{className:`flex flex-wrap justify-end gap-4 p-6`,children:r}),(0,D.jsx)(d,{asChild:!0,children:(0,D.jsx)(C,{className:`absolute top-3 right-3`,size:`lg`,label:`Close`,icon:(0,D.jsx)(o,{})})})]})]})}var D,O,k,A;function j(){return(j=e((()=>{n(),u(),g(),S(),v(),D=t(),O=h,k=c,A=d,E.__docgenInfo={description:`Asks someone to finish a task before going back to the page. It keeps
keyboard focus inside until it closes, and Escape closes it. For a short
confirmation next to a button, use Popover.`,methods:[],displayName:`DialogContent`,props:{title:{required:!0,tsType:{name:`string`},description:`A question or a plain statement of the task.`},description:{required:!1,tsType:{name:`string`},description:`One line about what happens next.`},footer:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Buttons. Put the main action last, on the right.`}},composes:[`Omit`]}})))()}var M,N,P,F,I,L,R;function z(){return(z=e((()=>{r(),b(),j(),v(),a(),w(),M=t(),N=y.check,P=i.meta({title:`Design System/Components/Actions/Dialog`,component:E,tags:[`autodocs`],args:{title:`Return this submission to the queue?`},argTypes:{footer:{control:!1}}}),F=[`No action needed`,`Send back to author`,`Recommend rejection`].map(e=>({value:e,label:e})),I=P.story({render:e=>(0,M.jsxs)(O,{children:[(0,M.jsx)(k,{asChild:!0,children:(0,M.jsx)(x,{variant:`secondary`,children:`Return to queue`})}),(0,M.jsx)(E,{...e,description:`Another screener can pick it up. Your notes stay with it.`,footer:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(A,{asChild:!0,children:(0,M.jsx)(x,{variant:`text`,children:`Keep screening`})}),(0,M.jsx)(A,{asChild:!0,children:(0,M.jsx)(x,{children:`Return to queue`})})]})})]})}),L=P.story({render:()=>(0,M.jsxs)(O,{children:[(0,M.jsx)(k,{asChild:!0,children:(0,M.jsxs)(x,{children:[(0,M.jsx)(N,{"aria-hidden":!0}),` Complete screening`]})}),(0,M.jsx)(E,{title:`Have you finished screening this submission?`,description:`You can still access this information for 30 days post-screening.`,footer:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(A,{asChild:!0,children:(0,M.jsx)(x,{variant:`text`,children:`Continue screening`})}),(0,M.jsx)(A,{asChild:!0,children:(0,M.jsxs)(x,{children:[(0,M.jsx)(N,{"aria-hidden":!0}),` Mark as complete`]})})]}),children:(0,M.jsxs)(`div`,{className:`grid gap-4`,children:[(0,M.jsx)(o,{label:`Recommendation`,options:F}),(0,M.jsxs)(`div`,{className:`grid justify-items-end gap-2`,children:[(0,M.jsx)(o,{labelPosition:`beside`,size:`sm`,label:`Authorship changes`,options:F}),(0,M.jsx)(o,{labelPosition:`beside`,size:`sm`,label:`Editor is author`,options:F}),(0,M.jsx)(o,{labelPosition:`beside`,size:`sm`,label:`Citations to reviewer`,options:F})]}),(0,M.jsx)(T,{label:`Rationale for recommendation`,helper:`Notes may not exceed 500 characters.`,limit:500})]})})]})}),R=[`Default`,`CompleteScreening`],I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Return to queue</Button>
      </DialogTrigger>
      <DialogContent
        {...args}
        description="Another screener can pick it up. Your notes stay with it."
        footer={
          <>
            <DialogClose asChild>
              <Button variant="text">Keep screening</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>Return to queue</Button>
            </DialogClose>
          </>
        }
      />
    </Dialog>
  ),
})`,...I.input.parameters?.docs?.source}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <Check aria-hidden /> Complete screening
        </Button>
      </DialogTrigger>
      <DialogContent
        title="Have you finished screening this submission?"
        description="You can still access this information for 30 days post-screening."
        footer={
          <>
            <DialogClose asChild>
              <Button variant="text">Continue screening</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>
                <Check aria-hidden /> Mark as complete
              </Button>
            </DialogClose>
          </>
        }
      >
        <div className="grid gap-4">
          <Select label="Recommendation" options={actions} />
          <div className="grid justify-items-end gap-2">
            <Select labelPosition="beside" size="sm" label="Authorship changes" options={actions} />
            <Select labelPosition="beside" size="sm" label="Editor is author" options={actions} />
            <Select labelPosition="beside" size="sm" label="Citations to reviewer" options={actions} />
          </div>
          <TextArea
            label="Rationale for recommendation"
            helper="Notes may not exceed 500 characters."
            limit={500}
          />
        </div>
      </DialogContent>
    </Dialog>
  ),
})`,...L.input.parameters?.docs?.source},description:{story:`From the March 2025 screens. Each signal gets its own decision, then one overall recommendation.`,...L.input.parameters?.docs?.description}}}})))()}z();export{L as CompleteScreening,I as Default,R as __namedExportsOrder};