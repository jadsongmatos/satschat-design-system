import{i as e}from"./preload-helper-CT_b8DTk.js";import{t}from"./iframe-BgvhsHco.js";import{t as n}from"./jsx-runtime-BOAYBI1-.js";var r,i,a=e((()=>{t(),r=n(),i=({label:e,id:t,value:n=0,onChange:i,min:a=0,max:o=100,step:s=1,showValue:c=!0,className:l=``})=>(0,r.jsxs)(`div`,{className:`flex flex-col gap-2 ${l}`,children:[(0,r.jsxs)(`div`,{className:`flex justify-between items-center`,children:[(0,r.jsx)(`label`,{htmlFor:t,className:`text-sm font-medium text-gray-700 dark:text-gray-200`,children:e}),c&&(0,r.jsx)(`span`,{className:`text-sm font-semibold text-blue-600 dark:text-blue-400 min-w-12 text-right`,children:n})]}),(0,r.jsx)(`input`,{type:`range`,id:t,value:n,onChange:e=>i?.(Number(e.target.value)),min:a,max:o,step:s,className:`w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-600 dark:accent-blue-500`}),(0,r.jsxs)(`div`,{className:`flex justify-between text-xs text-gray-500 dark:text-gray-400`,children:[(0,r.jsx)(`span`,{children:a}),(0,r.jsx)(`span`,{children:o})]})]}),i.__docgenInfo={description:``,methods:[],displayName:`Slider`,props:{label:{required:!0,tsType:{name:`string`},description:``},id:{required:!0,tsType:{name:`string`},description:``},value:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0`,computed:!1}},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: number) => void`,signature:{arguments:[{type:{name:`number`},name:`value`}],return:{name:`void`}}},description:``},min:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0`,computed:!1}},max:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`100`,computed:!1}},step:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},showValue:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`''`,computed:!1}}}}})),o,s,c,l,u,d,f;e((()=>{a(),{fn:o}=__STORYBOOK_MODULE_TEST__,s={title:`Form/Slider`,component:i,parameters:{layout:`centered`},tags:[`autodocs`],args:{onChange:o()}},c={args:{label:`Volume`,id:`volume`,value:50}},l={args:{label:`Plays Guitar`,id:`guitar`,value:75,min:0,max:100}},u={args:{label:`Experience Level`,id:`experience`,value:30,showValue:!1}},d={args:{label:`Custom Range`,id:`custom-range`,value:5,min:1,max:20,step:1}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Volume',
    id: 'volume',
    value: 50
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Plays Guitar',
    id: 'guitar',
    value: 75,
    min: 0,
    max: 100
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Experience Level',
    id: 'experience',
    value: 30,
    showValue: false
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Custom Range',
    id: 'custom-range',
    value: 5,
    min: 1,
    max: 20,
    step: 1
  }
}`,...d.parameters?.docs?.source}}},f=[`Default`,`Skill`,`NoValue`,`CustomRange`]}))();export{d as CustomRange,c as Default,u as NoValue,l as Skill,f as __namedExportsOrder,s as default};