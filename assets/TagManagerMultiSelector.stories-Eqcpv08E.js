import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as h}from"./iframe-jNZAU1Um.js";import"./preload-helper-PPVm8Dsz.js";const q=({tag:a,state:o="default",showAction:s=!1,showAvatar:r=!1,showImage:p=!1,onClick:d,onMouseEnter:f,onMouseLeave:i})=>{const c=o==="selected",C=`tag-option ${o}`;return e.jsxs("div",{className:C,onClick:d,onMouseEnter:f,onMouseLeave:i,role:"option","aria-selected":c,tabIndex:0,onKeyDown:v=>{(v.key==="Enter"||v.key===" ")&&(v.preventDefault(),d?.())},children:[r&&a.avatar&&e.jsx("div",{className:"tag-option__avatar",children:e.jsx("img",{src:a.avatar,alt:""})}),p&&a.image&&e.jsx("div",{className:"tag-option__image",children:e.jsx("img",{src:a.image,alt:""})}),e.jsx("p",{className:"tag-option__label",children:a.label}),s&&e.jsx("p",{className:"tag-option__action",children:"⏎ to add"})]})};q.__docgenInfo={description:"TagOption - Individual tag item in the multi-selector",methods:[],displayName:"TagOption",props:{tag:{required:!0,tsType:{name:"Tag"},description:""},state:{required:!1,tsType:{name:"union",raw:"'default' | 'new' | 'selected' | 'hover' | 'remove'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'new'"},{name:"literal",value:"'selected'"},{name:"literal",value:"'hover'"},{name:"literal",value:"'remove'"}]},description:"",defaultValue:{value:"'default'",computed:!1}},showAction:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},showAvatar:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},showImage:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onMouseEnter:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onMouseLeave:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};const W=({tags:a,selectedTags:o=[],searchValue:s="",showNewTag:r=!1,maxHeight:p=168,onSelectTag:d,onDeselectTag:f,onCreateTag:i,onManageTags:c,onSearchChange:C,className:v="",ariaLabel:R="Tag selector"})=>{const[b,m]=h.useState(-1),V=h.useRef(null),F=t=>o.includes(t),H=t=>{F(t.id)?f?.(t.id):d?.(t.id)},K=()=>{s.trim()&&(i?.(s.trim()),C?.(""))};h.useEffect(()=>{const t=g=>{const y=r?a.length+1:a.length;switch(g.key){case"ArrowDown":g.preventDefault(),m(l=>(l+1)%y);break;case"ArrowUp":g.preventDefault(),m(l=>(l-1+y)%y);break;case"Enter":if(g.preventDefault(),b===0&&r)K();else{const l=r?b-1:b;l>=0&&l<a.length&&H(a[l])}break;case"Escape":m(-1);break}},u=V.current;if(u)return u.addEventListener("keydown",t),()=>u.removeEventListener("keydown",t)},[b,a,r,s]);const U=a.length>5;return e.jsxs("div",{className:`tag-manager-multi-selector ${v}`,role:"combobox","aria-label":R,"aria-expanded":"true",children:[e.jsxs("div",{className:"tag-manager__list-container",style:{height:`${p}px`},children:[U&&e.jsxs("div",{className:"tag-manager__scrollbar",children:[e.jsx("div",{className:"tag-manager__scrollbar-track"}),e.jsx("div",{className:"tag-manager__scrollbar-thumb"})]}),e.jsxs("div",{ref:V,className:"tag-manager__list",role:"listbox","aria-multiselectable":"true",tabIndex:0,children:[r&&s&&e.jsx(q,{tag:{id:"new",label:s},state:"new",showAction:!0,showAvatar:!1,showImage:!1,onClick:K,onMouseEnter:()=>m(0)}),a.map((t,u)=>{const g=r?u+1:u,y=F(t.id),l=b===g;let L="default";return y?L="selected":l&&(L="hover"),e.jsx(q,{tag:t,state:L,showAction:!1,showAvatar:!!t.avatar,showImage:!!t.image,onClick:()=>H(t),onMouseEnter:()=>m(g),onMouseLeave:()=>m(-1)},t.id)})]})]}),e.jsx("div",{className:"tag-manager__action",children:e.jsxs("button",{className:"tag-manager__manage-button",onClick:c,type:"button","aria-label":"Manage tags",children:[e.jsxs("svg",{className:"tag-manager__icon",width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",children:[e.jsx("path",{d:"M8.75 3.75H3.75V8.75H8.75V3.75Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),e.jsx("path",{d:"M16.25 10L13.75 7.5L11.25 10",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),e.jsx("span",{className:"tag-manager__manage-text",children:"Manage tags"})]})})]})};W.__docgenInfo={description:`TagManagerMultiSelector - A dropdown component for selecting and managing tags

Features:
- Multi-selection support
- New tag creation
- Keyboard navigation (Arrow keys, Enter, Escape)
- ARIA compliant
- Scrollable list with custom scrollbar`,methods:[],displayName:"TagManagerMultiSelector",props:{tags:{required:!0,tsType:{name:"Array",elements:[{name:"Tag"}],raw:"Tag[]"},description:"Available tags to display in the list"},selectedTags:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"Currently selected tag IDs",defaultValue:{value:"[]",computed:!1}},searchValue:{required:!1,tsType:{name:"string"},description:"Current search/input value for creating new tags",defaultValue:{value:"''",computed:!1}},showNewTag:{required:!1,tsType:{name:"boolean"},description:`Show the "new tag" creation option
@default false`,defaultValue:{value:"false",computed:!1}},maxHeight:{required:!1,tsType:{name:"number"},description:`Maximum height of the options list (scrollable)
@default 168`,defaultValue:{value:"168",computed:!1}},onSelectTag:{required:!1,tsType:{name:"signature",type:"function",raw:"(tagId: string) => void",signature:{arguments:[{type:{name:"string"},name:"tagId"}],return:{name:"void"}}},description:"Callback when a tag is selected"},onDeselectTag:{required:!1,tsType:{name:"signature",type:"function",raw:"(tagId: string) => void",signature:{arguments:[{type:{name:"string"},name:"tagId"}],return:{name:"void"}}},description:"Callback when a tag is deselected"},onCreateTag:{required:!1,tsType:{name:"signature",type:"function",raw:"(tagLabel: string) => void",signature:{arguments:[{type:{name:"string"},name:"tagLabel"}],return:{name:"void"}}},description:"Callback when a new tag is created"},onManageTags:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:'Callback when "Manage tags" action is clicked'},onSearchChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:"Callback when search value changes"},className:{required:!1,tsType:{name:"string"},description:"Additional CSS class name",defaultValue:{value:"''",computed:!1}},ariaLabel:{required:!1,tsType:{name:"string"},description:"ARIA label for the component",defaultValue:{value:"'Tag selector'",computed:!1}}}};const n=[{id:"1",label:"this-is-a-tag"},{id:"2",label:"this-is-another-tag"},{id:"3",label:"this-is-a-third-tag"},{id:"4",label:"this-is-also-a-tag"},{id:"5",label:"this-is-a-tag"},{id:"6",label:"this-is-another-tag"}],O=[{id:"1",label:"this-is-a-tag",avatar:"https://i.pravatar.cc/150?img=1",image:"https://picsum.photos/seed/1/80/48"},{id:"2",label:"this-is-another-tag",avatar:"https://i.pravatar.cc/150?img=2",image:"https://picsum.photos/seed/2/80/48"},{id:"3",label:"this-is-a-third-tag",avatar:"https://i.pravatar.cc/150?img=3",image:"https://picsum.photos/seed/3/80/48"},{id:"4",label:"this-is-also-a-tag",avatar:"https://i.pravatar.cc/150?img=4",image:"https://picsum.photos/seed/4/80/48"},{id:"5",label:"this-is-a-tag",avatar:"https://i.pravatar.cc/150?img=5",image:"https://picsum.photos/seed/5/80/48"},{id:"6",label:"this-is-another-tag",avatar:"https://i.pravatar.cc/150?img=6",image:"https://picsum.photos/seed/6/80/48"}],Z={title:"Components/TagManagerMultiSelector",component:W,tags:["autodocs"],argTypes:{tags:{description:"Array of tags to display",control:"object"},selectedTags:{description:"Array of selected tag IDs",control:"object"},searchValue:{description:"Current search/input value for creating new tags",control:"text"},showNewTag:{description:'Show the "new tag" creation option',control:"boolean"},maxHeight:{description:"Maximum height of the options list",control:"number"},onSelectTag:{action:"tag selected"},onDeselectTag:{action:"tag deselected"},onCreateTag:{action:"tag created"},onManageTags:{action:"manage tags clicked"},onSearchChange:{action:"search changed"}},parameters:{layout:"centered",docs:{description:{component:"A dropdown component for selecting and managing tags with multi-selection support, new tag creation, and full keyboard accessibility."}}}},D=a=>{const[o,s]=h.useState(a.selectedTags||[]),[r,p]=h.useState(a.searchValue||""),[d,f]=h.useState(a.tags||n);return e.jsx(W,{...a,tags:d,selectedTags:o,searchValue:r,onSelectTag:i=>{s([...o,i])},onDeselectTag:i=>{s(o.filter(c=>c!==i))},onCreateTag:i=>{const c={id:`new-${Date.now()}`,label:i};f([c,...d]),s([...o,c.id]),p("")},onSearchChange:p,onManageTags:()=>alert("Manage tags clicked")})},T={args:{tags:n,selectedTags:[],showNewTag:!1}},w={args:{tags:n,selectedTags:[],searchValue:"this-is-a-tag",showNewTag:!0}},x={args:{tags:n,selectedTags:["2","5"],searchValue:"this-is-a-tag",showNewTag:!0}},S={render:()=>e.jsx(D,{tags:n})},k={render:()=>e.jsx(D,{tags:O})},j={args:{tags:n,selectedTags:["1","3","5"]}},_={args:{tags:[],selectedTags:[]}},A={args:{tags:[{id:"1",label:"only-tag"}],selectedTags:[]}},N={args:{tags:[{id:"1",label:"this-is-a-very-long-tag-name-that-should-be-truncated"},{id:"2",label:"another-extremely-long-tag-label-for-testing"},{id:"3",label:"short"}],selectedTags:[]}},I={args:{tags:n,selectedTags:n.map(a=>a.id)}},E={args:{tags:[...n,{id:"7",label:"seventh-tag"},{id:"8",label:"eighth-tag"},{id:"9",label:"ninth-tag"},{id:"10",label:"tenth-tag"}],selectedTags:[]}},M={render:()=>e.jsxs("div",{children:[e.jsxs("p",{style:{marginBottom:"16px",fontFamily:"sans-serif",fontSize:"14px"},children:["Focus the list and use:",e.jsx("br",{}),"• Arrow Up/Down to navigate",e.jsx("br",{}),"• Enter to select/deselect",e.jsx("br",{}),"• Esc to clear hover"]}),e.jsx(D,{tags:n})]}),parameters:{docs:{description:{story:"The component supports full keyboard navigation for accessibility. Use arrow keys to move through options and Enter to select."}}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    tags: sampleTags,
    selectedTags: [],
    showNewTag: false
  }
}`,...T.parameters?.docs?.source},description:{story:"Default state - Simple tag list without any selections",...T.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    tags: sampleTags,
    selectedTags: [],
    searchValue: 'this-is-a-tag',
    showNewTag: true
  }
}`,...w.parameters?.docs?.source},description:{story:`With new tag input - Shows the new tag creation option
Type in the search field and press Enter to add`,...w.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    tags: sampleTags,
    selectedTags: ['2', '5'],
    searchValue: 'this-is-a-tag',
    showNewTag: true
  }
}`,...x.parameters?.docs?.source},description:{story:"With new tag and selected items - Shows both new tag option and selected items",...x.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveWrapper tags={sampleTags} />
}`,...S.parameters?.docs?.source},description:{story:`Interactive example - Fully functional with state management
Click tags to select/deselect, type to create new tags`,...S.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveWrapper tags={sampleTagsWithImages} />
}`,...k.parameters?.docs?.source},description:{story:"With avatars - Tags with avatar images",...k.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    tags: sampleTags,
    selectedTags: ['1', '3', '5']
  }
}`,...j.parameters?.docs?.source},description:{story:"With selected tags - Shows multiple selected items",...j.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    tags: [],
    selectedTags: []
  }
}`,..._.parameters?.docs?.source},description:{story:"Empty state - No tags available",..._.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    tags: [{
      id: '1',
      label: 'only-tag'
    }],
    selectedTags: []
  }
}`,...A.parameters?.docs?.source},description:{story:"Single tag - List with only one tag",...A.parameters?.docs?.description}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    tags: [{
      id: '1',
      label: 'this-is-a-very-long-tag-name-that-should-be-truncated'
    }, {
      id: '2',
      label: 'another-extremely-long-tag-label-for-testing'
    }, {
      id: '3',
      label: 'short'
    }],
    selectedTags: []
  }
}`,...N.parameters?.docs?.source},description:{story:"Long tag labels - Tests text overflow handling",...N.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    tags: sampleTags,
    selectedTags: sampleTags.map(tag => tag.id)
  }
}`,...I.parameters?.docs?.source},description:{story:"All selected - Every tag is selected",...I.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    tags: [...sampleTags, {
      id: '7',
      label: 'seventh-tag'
    }, {
      id: '8',
      label: 'eighth-tag'
    }, {
      id: '9',
      label: 'ninth-tag'
    }, {
      id: '10',
      label: 'tenth-tag'
    }],
    selectedTags: []
  }
}`,...E.parameters?.docs?.source},description:{story:"Scrollable list - More tags than can fit in viewport",...E.parameters?.docs?.description}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => <div>
      <p style={{
      marginBottom: '16px',
      fontFamily: 'sans-serif',
      fontSize: '14px'
    }}>
        Focus the list and use:
        <br />• Arrow Up/Down to navigate
        <br />• Enter to select/deselect
        <br />• Esc to clear hover
      </p>
      <InteractiveWrapper tags={sampleTags} />
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'The component supports full keyboard navigation for accessibility. Use arrow keys to move through options and Enter to select.'
      }
    }
  }
}`,...M.parameters?.docs?.source},description:{story:"Keyboard navigation - Focus the list and use arrow keys, Enter to select",...M.parameters?.docs?.description}}};const G=["Default","WithNewTag","WithNewTagAndSelected","Interactive","WithAvatars","WithSelected","Empty","SingleTag","LongLabels","AllSelected","ScrollableList","KeyboardNavigation"];export{I as AllSelected,T as Default,_ as Empty,S as Interactive,M as KeyboardNavigation,N as LongLabels,E as ScrollableList,A as SingleTag,k as WithAvatars,w as WithNewTag,x as WithNewTagAndSelected,j as WithSelected,G as __namedExportsOrder,Z as default};
