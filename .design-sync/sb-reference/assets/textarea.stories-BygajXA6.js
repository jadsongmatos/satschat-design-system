import{i as e}from"./preload-helper-CT_b8DTk.js";import{t}from"./iframe-BgvhsHco.js";import{t as n}from"./jsx-runtime-BOAYBI1-.js";var r,i,a=e((()=>{t(),r=n(),i=({label:e,id:t,value:n=``,onChange:i,placeholder:a,required:o=!1,disabled:s=!1,rows:c=4,maxLength:l,className:u=``,textareaClassName:d=``})=>(0,r.jsxs)(`div`,{className:`flex flex-col gap-2 ${u}`,children:[e&&(0,r.jsxs)(`label`,{htmlFor:t,className:`text-sm font-semibold text-gray-700 dark:text-gray-200`,children:[e,o&&(0,r.jsx)(`span`,{className:`text-red-500 ml-1`,children:`*`})]}),(0,r.jsx)(`textarea`,{id:t,value:n,onChange:e=>i?.(e.target.value),placeholder:a,required:o,disabled:s,rows:c,maxLength:l,className:`w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed resize-none ${d}`})]}),i.__docgenInfo={description:``,methods:[],displayName:`Textarea`,props:{label:{required:!1,tsType:{name:`string`},description:``},id:{required:!0,tsType:{name:`string`},description:``},value:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`''`,computed:!1}},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: string) => void`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`void`}}},description:``},placeholder:{required:!1,tsType:{name:`string`},description:``},required:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},disabled:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},rows:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`4`,computed:!1}},maxLength:{required:!1,tsType:{name:`number`},description:``},className:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`''`,computed:!1}},textareaClassName:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`''`,computed:!1}}}}})),o,s,c,l,u,d;e((()=>{a(),{fn:o}=__STORYBOOK_MODULE_TEST__,s={title:`Form/Textarea`,component:i,parameters:{layout:`centered`},tags:[`autodocs`],args:{onChange:o()}},c={args:{label:`Message`,id:`message`,placeholder:`Type your message...`,rows:4}},l={args:{label:`Pre-defined Message`,id:`preMessage`,value:`Hi! Let’s chat on SatsChat.`,placeholder:`Write a short invitation...`,rows:4,maxLength:300}},u={args:{id:`notes`,placeholder:`Notes`,rows:3}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message',
    id: 'message',
    placeholder: 'Type your message...',
    rows: 4
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Pre-defined Message',
    id: 'preMessage',
    value: 'Hi! Let’s chat on SatsChat.',
    placeholder: 'Write a short invitation...',
    rows: 4,
    maxLength: 300
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'notes',
    placeholder: 'Notes',
    rows: 3
  }
}`,...u.parameters?.docs?.source}}},d=[`Default`,`WithValue`,`NoLabel`]}))();export{c as Default,u as NoLabel,l as WithValue,d as __namedExportsOrder,s as default};