import{i as e,s as t}from"./preload-helper-CT_b8DTk.js";import{t as n}from"./iframe-BgvhsHco.js";import{t as r}from"./jsx-runtime-BOAYBI1-.js";var i,a,o,s=e((()=>{i=t(n(),1),a=r(),o=({label:e,id:t,value:n=``,onChange:r,placeholder:o,required:s=!1,disabled:c=!1,readOnly:l=!1,variant:u=`text`,name:d,min:f,max:p,className:m=``,inputClassName:h=``,showToggle:g=!1})=>{let[_,v]=i.useState(!1),y=g?_?`text`:`password`:u===`password`?`password`:u===`number`?`number`:`text`;return(0,a.jsxs)(`div`,{className:`flex flex-col gap-2 ${m}`,children:[(0,a.jsxs)(`label`,{htmlFor:t,className:`text-sm font-medium text-gray-700 dark:text-gray-200`,children:[e,s&&(0,a.jsx)(`span`,{className:`text-red-500 ml-1`,children:`*`})]}),(0,a.jsxs)(`div`,{className:`relative`,children:[(0,a.jsx)(`input`,{type:y,id:t,name:d,value:n,onChange:e=>r?.(e.target.value),placeholder:o,required:s,disabled:c,readOnly:l,min:f,max:p,className:`w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed read-only:bg-gray-50 dark:read-only:bg-gray-900 transition-colors ${h}`}),g&&(0,a.jsx)(`button`,{type:`button`,onClick:()=>v(e=>!e),"aria-label":_?`Hide value`:`Show value`,className:`absolute inset-y-0 right-2 flex items-center px-2 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200`,children:_?`Hide`:`Show`})]})]})},o.__docgenInfo={description:``,methods:[],displayName:`Input`,props:{label:{required:!0,tsType:{name:`string`},description:``},id:{required:!0,tsType:{name:`string`},description:``},value:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`''`,computed:!1}},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: string) => void`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`void`}}},description:``},placeholder:{required:!1,tsType:{name:`string`},description:``},required:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},disabled:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},readOnly:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},variant:{required:!1,tsType:{name:`union`,raw:`'text' | 'email' | 'password' | 'number' | 'url'`,elements:[{name:`literal`,value:`'text'`},{name:`literal`,value:`'email'`},{name:`literal`,value:`'password'`},{name:`literal`,value:`'number'`},{name:`literal`,value:`'url'`}]},description:``,defaultValue:{value:`'text'`,computed:!1}},name:{required:!1,tsType:{name:`string`},description:``},min:{required:!1,tsType:{name:`number`},description:``},max:{required:!1,tsType:{name:`number`},description:``},className:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`''`,computed:!1}},inputClassName:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`''`,computed:!1}},showToggle:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}}}}})),c,l,u,d,f,p,m,h;e((()=>{s(),{fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Form/Input`,component:o,parameters:{layout:`centered`},tags:[`autodocs`],args:{onChange:c()}},u={args:{label:`Email Address`,id:`email`,placeholder:`Enter your email`}},d={args:{label:`First Name`,id:`firstName`,placeholder:`John`,required:!0}},f={args:{label:`Last Name`,id:`lastName`,value:`Doe`,placeholder:`Enter last name`}},p={args:{label:`Encryption Password`,id:`password`,variant:`password`,placeholder:`At least 6 characters`,showToggle:!0}},m={args:{label:`Budget (msat)`,id:`budget`,variant:`number`,value:`50000`,min:1}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Email Address',
    id: 'email',
    placeholder: 'Enter your email'
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'First Name',
    id: 'firstName',
    placeholder: 'John',
    required: true
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Last Name',
    id: 'lastName',
    value: 'Doe',
    placeholder: 'Enter last name'
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Encryption Password',
    id: 'password',
    variant: 'password',
    placeholder: 'At least 6 characters',
    showToggle: true
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Budget (msat)',
    id: 'budget',
    variant: 'number',
    value: '50000',
    min: 1
  }
}`,...m.parameters?.docs?.source}}},h=[`Default`,`Required`,`WithValue`,`Password`,`Number`]}))();export{u as Default,m as Number,p as Password,d as Required,f as WithValue,h as __namedExportsOrder,l as default};