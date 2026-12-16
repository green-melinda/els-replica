import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,I as n,n as r,r as i}from"./iframe-DbQu2MAR.js";import{n as a,r as o}from"./styles-C3c-vxPt.js";import{n as s,t as c}from"./utils-BfzBdSRY.js";import{n as l,t as u}from"./icons-BPwCXyFz.js";function d({className:e,label:t,...n}){return(0,_.jsx)(`div`,{role:`region`,"aria-label":t,tabIndex:0,className:c(`overflow-x-auto`,a),children:(0,_.jsx)(`table`,{"aria-label":t,className:c(`w-full border-collapse text-left text-base`,e),...n})})}function f({className:e,...t}){return(0,_.jsx)(`thead`,{className:c(`border-b-(length:--line-width) border-border-table-header bg-table-header`,e),...t})}function p(e){return(0,_.jsx)(`tbody`,{...e})}function m({className:e,changed:t=!1,...n}){return(0,_.jsx)(`tr`,{className:c(`border-b-(length:--line-width) border-border-table`,t&&`font-bold`,e),...n})}function h({className:e,alignEnd:t=!1,...n}){return(0,_.jsx)(`th`,{scope:`col`,className:c(`h-10 px-2 font-bold whitespace-nowrap`,t&&`text-right`,e),...n})}function g({className:e,alignEnd:t=!1,...n}){return(0,_.jsx)(`td`,{className:c(`h-10 px-2 py-2 [&_svg]:size-6`,t&&`text-right`,e),...n})}var _;function v(){return(v=e((()=>{n(),o(),s(),_=t(),d.__docgenInfo={description:`For comparing rows of the same kind of thing. The submission page uses it for
authors. On a narrow screen it scrolls sideways inside its own box.`,methods:[],displayName:`Table`,props:{label:{required:!0,tsType:{name:`string`},description:`Names the table for screen readers, like "Authors".`}}},f.__docgenInfo={description:``,methods:[],displayName:`TableHeader`},p.__docgenInfo={description:``,methods:[],displayName:`TableBody`},m.__docgenInfo={description:``,methods:[],displayName:`TableRow`,props:{changed:{required:!1,tsType:{name:`boolean`},description:`Makes the row bold, for an author who was added or removed.`,defaultValue:{value:`false`,computed:!1}}}},h.__docgenInfo={description:``,methods:[],displayName:`TableHead`,props:{alignEnd:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}}}},g.__docgenInfo={description:``,methods:[],displayName:`TableCell`,props:{alignEnd:{required:!1,tsType:{name:`boolean`},description:`Lines text up on the right, for dates and numbers.`,defaultValue:{value:`false`,computed:!1}}}}})))()}var y,b,x,S,C,w,T;function E(){return(E=e((()=>{r(),l(),v(),y=t(),{added:b,removed:x}=u,S=i.meta({title:`Design System/Components/Layout and structure/Table`,component:d,tags:[`autodocs`],args:{label:`Authors`},subcomponents:{TableRow:m,TableCell:g}}),C=[{name:`Imogen Vale`,revision:`R0`,email:`ivale@example.edu`,from:`Northfield University`,date:`30 December 2024`},{name:`Tomas Lindqvist`,revision:`R1`,email:`tlindqvist@example.edu`,from:`Harbor Institute`,date:`25 January 2025`,change:`added`},{name:`Priya Nandakumar`,revision:`R0`,email:`pnandakumar@example.edu`,from:`Northfield University`,date:`30 December 2024`},{name:`Oscar Whitfield`,revision:`R1`,email:`owhitfield@example.edu`,from:`Eastmoor College`,date:`25 January 2025`,change:`removed`}],w=S.story({render:e=>(0,y.jsxs)(d,{...e,children:[(0,y.jsx)(f,{children:(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(h,{className:`w-10`,children:(0,y.jsx)(`span`,{className:`sr-only`,children:`Change`})}),(0,y.jsx)(h,{className:`w-10`,children:(0,y.jsx)(`span`,{className:`sr-only`,children:`Order`})}),(0,y.jsx)(h,{children:`Name`}),(0,y.jsx)(h,{children:`Revision`}),(0,y.jsx)(h,{children:`Email address`}),(0,y.jsx)(h,{children:`Affiliation`}),(0,y.jsx)(h,{alignEnd:!0,children:`Date modified`})]})}),(0,y.jsx)(p,{children:C.map((e,t)=>(0,y.jsxs)(m,{changed:!!e.change,children:[(0,y.jsxs)(g,{children:[e.change===`added`&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(b,{"aria-hidden":!0}),(0,y.jsx)(`span`,{className:`sr-only`,children:`Added`})]}),e.change===`removed`&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(x,{"aria-hidden":!0,className:`text-alert-text`}),(0,y.jsx)(`span`,{className:`sr-only`,children:`Removed`})]})]}),(0,y.jsxs)(g,{children:[t+1,`.`]}),(0,y.jsx)(g,{children:e.name}),(0,y.jsx)(g,{children:e.revision}),(0,y.jsx)(g,{children:e.email}),(0,y.jsx)(g,{children:e.from}),(0,y.jsx)(g,{alignEnd:!0,children:e.date})]},e.name))})]})}),T=[`Authors`],w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <tr>
          <TableHead className="w-10"><span className="sr-only">Change</span></TableHead>
          <TableHead className="w-10"><span className="sr-only">Order</span></TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Revision</TableHead>
          <TableHead>Email address</TableHead>
          <TableHead>Affiliation</TableHead>
          <TableHead alignEnd>Date modified</TableHead>
        </tr>
      </TableHeader>
      <TableBody>
        {authors.map((author, i) => (
          <TableRow key={author.name} changed={Boolean(author.change)}>
            <TableCell>
              {author.change === "added" && (
                <>
                  <Added aria-hidden />
                  <span className="sr-only">Added</span>
                </>
              )}
              {author.change === "removed" && (
                <>
                  <Removed aria-hidden className="text-alert-text" />
                  <span className="sr-only">Removed</span>
                </>
              )}
            </TableCell>
            <TableCell>{i + 1}.</TableCell>
            <TableCell>{author.name}</TableCell>
            <TableCell>{author.revision}</TableCell>
            <TableCell>{author.email}</TableCell>
            <TableCell>{author.from}</TableCell>
            <TableCell alignEnd>{author.date}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
})`,...w.input.parameters?.docs?.source},description:{story:`Bold rows changed since the last revision. The icon says how.`,...w.input.parameters?.docs?.description}}}})))()}E();export{w as Authors,T as __namedExportsOrder};