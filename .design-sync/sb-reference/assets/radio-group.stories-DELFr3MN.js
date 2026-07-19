import{i as e}from"./preload-helper-CT_b8DTk.js";import{t}from"./iframe-BgvhsHco.js";import{t as n}from"./jsx-runtime-BOAYBI1-.js";var r,i,a=e((()=>{t(),r=n(),i=({label:e,name:t,options:n,value:i,onChange:a,className:o=``})=>(0,r.jsxs)(`div`,{className:`flex flex-col gap-3 ${o}`,children:[(0,r.jsx)(`label`,{className:`text-sm font-medium text-gray-700 dark:text-gray-200`,children:e}),(0,r.jsx)(`div`,{className:`flex gap-4`,children:n.map(e=>(0,r.jsxs)(`label`,{className:`flex items-center gap-2 cursor-pointer group`,children:[(0,r.jsx)(`input`,{type:`radio`,name:t,value:e.value,checked:i===e.value,onChange:e=>a?.(e.target.value),className:`w-4 h-4 text-blue-600 border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 cursor-pointer`}),(0,r.jsx)(`span`,{className:`text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors`,children:e.label})]},e.value))})]}),i.__docgenInfo={description:``,methods:[],displayName:`RadioGroup`,props:{label:{required:!0,tsType:{name:`string`},description:``},name:{required:!0,tsType:{name:`string`},description:``},options:{required:!0,tsType:{name:`Array`,elements:[{name:`RadioOption`}],raw:`Array<RadioOption>`},description:``},value:{required:!1,tsType:{name:`string`},description:``},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: string) => void`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`void`}}},description:``},className:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`''`,computed:!1}}}}})),o,s,c,l,u,d;e((()=>{a(),{fn:o}=__STORYBOOK_MODULE_TEST__,s={title:`Form/RadioGroup`,component:i,parameters:{layout:`centered`},tags:[`autodocs`],args:{onChange:o()}},c={args:{label:`Employment Type`,name:`employmentType`,options:[{value:`full-time`,label:`Full Time`},{value:`part-time`,label:`Part Time`}]}},l={args:{label:`Employment Type`,name:`employmentType`,options:[{value:`full-time`,label:`Full Time`},{value:`part-time`,label:`Part Time`}],value:`full-time`}},u={args:{label:`Subscription Plan`,name:`plan`,options:[{value:`basic`,label:`Basic`},{value:`pro`,label:`Pro`},{value:`enterprise`,label:`Enterprise`}],value:`pro`}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Employment Type',
    name: 'employmentType',
    options: [{
      value: 'full-time',
      label: 'Full Time'
    }, {
      value: 'part-time',
      label: 'Part Time'
    }]
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Employment Type',
    name: 'employmentType',
    options: [{
      value: 'full-time',
      label: 'Full Time'
    }, {
      value: 'part-time',
      label: 'Part Time'
    }],
    value: 'full-time'
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Subscription Plan',
    name: 'plan',
    options: [{
      value: 'basic',
      label: 'Basic'
    }, {
      value: 'pro',
      label: 'Pro'
    }, {
      value: 'enterprise',
      label: 'Enterprise'
    }],
    value: 'pro'
  }
}`,...u.parameters?.docs?.source}}},d=[`Default`,`Selected`,`MultipleOptions`]}))();export{c as Default,u as MultipleOptions,l as Selected,d as __namedExportsOrder,s as default};