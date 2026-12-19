const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./DAgIe16V.js","./UwGxvy1U.js","./entry.B1vT16hK.css","./C3TrrzTM.js","./C-5W83fZ.js","./FunctionSnippet.DMgxhDa1.css","./Bzl-YADM.js","./ButtonList.Cd-0A8zx.css","./PreFooter.Bm2nB1TB.css","./Ds3Bc98N.js","./DiLfIAR3.js","./LogoBig.Hsw7gqmn.css","./Footer.CyLTpGyB.css"])))=>i.map(i=>d[i]);
import{am as S,y as E,z as T,A as I,_ as $,i as O,a as R,b as a,c as o,d as m,w as F,e as n,u as t,a6 as V,h as i,n as j,t as d,K as x,L as A,f as C,m as v,O as B,r as L,P,an as D,J as H,Q as M,R as w,T as N,U as q,V as Q,W as U,X as W}from"./UwGxvy1U.js";import{u as X,c as z}from"./Cns-pOtb.js";import{C as G}from"./BmTXU7k_.js";import{A as J}from"./CSC-VMJO.js";import"./BnIG6dEz.js";import"./B6qrAInH.js";import"./ejPZM6Zk.js";import"./Hnz7F_HP.js";import"./BJEAJO0A.js";function K(e){return I`*[_type == 'author' && slug.current == "${e}"][0]{
    "type": "page.author",
    name,
    "slug": slug.current,
    role,
    company,
    bio,
    credentials,
    photo {...${S()}},
    "socials": socials[defined(url)]{ network, url },
    "metadata": {
      ...*[_type == 'settings'][0].metadata{ sitename, "sitedescription": description },
      "slug": slug.current,
      "title": name,
      "description": coalesce(metaDescription, bio, select(
        defined(role) && defined(company) => name + " is " + role + " at " + company + ". Read their articles on the Ethiack Info Hub.",
        "Articles by " + name + " on the Ethiack Info Hub."
      )),
      "image": photo.asset->url,
      // customer/quote authors with no article and no bio would be thin pages: they stay reachable but out of search results
      "noindex": !defined(bio) && count(*[_type in ['page.article', 'pdfArticle'] && references(^._id)]) == 0,
      "organization": *[_type == 'settings'][0].organizationSchema,
      "personSchema": {
        name,
        role,
        company,
        bio,
        "image": photo.asset->url,
        "sameAs": socials[defined(url)].url
      }
    },
    "articles": *[_type in ['page.article', 'pdfArticle'] && references(^._id)] | order(coalesce(sections[0].date, date, _createdAt) desc) {
      "title": coalesce(sections[0].title, title),
      "slug": coalesce(metadata.slug.current, slug.current),
      "date": coalesce(sections[0].date, date, _createdAt),
      "category": coalesce(sections[0].category->{ name, "slug": slug.current }, category->{ name, "slug": slug.current }, { "name": "Article", "slug": "all" }),
      "pdfUrl": pdf.asset->url
    },
    "footer": {...${E()}},
    "pre-footer": ${T("page.infoHub")}
  }`}const Y=z("components/sections/PreFooter/PreFooter.vue",()=>P(()=>import("./DAgIe16V.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url).then(e=>e.default||e)),Z=z("components/sections/Footer/Footer.vue",()=>P(()=>import("./Ds3Bc98N.js"),__vite__mapDeps([9,1,2,10,11,6,7,12]),import.meta.url).then(e=>e.default||e)),ee={class:"g-row header-row","data-menu-theme":"light"},te={key:0,class:"g-col xxl-8 xl-10 sm-32 photo-col"},ae={class:"photo"},oe={class:"-title-1 title"},se={key:0,class:"-subtitle-2 role"},re={key:1,class:"-text-2 bio"},ne={key:2,class:"credentials"},ie={key:3,class:"socials"},le=["href"],ce={__name:"Author",props:{name:{type:String,default:""},role:{type:String,default:void 0},company:{type:String,default:void 0},bio:{type:String,default:void 0},credentials:{type:Array,default:void 0},photo:{type:Object,default:void 0},socials:{type:Array,default:void 0},articles:{type:Array,default:()=>[]},footer:{type:Object,default:void 0},preFooter:{type:Object,default:void 0}},setup(e){const r=e,p={linkedIn:"LinkedIn",x:"X",github:"GitHub",website:"Website",facebook:"Facebook",instagram:"Instagram",youtube:"YouTube"},f=B(()=>[r.role,r.company].filter(Boolean).join(", ")),{factor:y}=X(),c={preFooter:500*y,footer:750*y};D("updateActiveElement",()=>{});const g=L(null),h=O("pageContext");return R(()=>{setTimeout(()=>h.$page.loader.dispatch("hydration-ready"),c.footer+50)}),(s,l)=>{const b=Y,k=Z;return a(),o("div",{ref_key:"el",ref:g,"data-component":"author","data-page":"Author.page"},[m(t(G),null,{default:F(()=>[n("div",ee,[e.photo?(a(),o("div",te,[n("div",ae,[m(t(V),{asset:e.photo,sizes:"320px"},null,8,["asset"])])])):i("",!0),n("div",{class:j(`g-col ${e.photo?"xxl-16 xl-20":"xxl-24"} sm-32 info-col`)},[n("h1",oe,d(e.name),1),t(f)?(a(),o("p",se,d(t(f)),1)):i("",!0),e.bio?(a(),o("p",re,d(e.bio),1)):i("",!0),e.credentials?.length?(a(),o("section",ne,[l[0]||(l[0]=n("h2",{class:"-mono-1 -uppercase label"},"Credentials and recognition",-1)),n("ul",null,[(a(!0),o(x,null,A(e.credentials,(u,_)=>(a(),o("li",{key:_,class:"-text-2"},d(u),1))),128))])])):i("",!0),e.socials?.length?(a(),o("ul",ie,[(a(!0),o(x,null,A(e.socials,(u,_)=>(a(),o("li",{key:_},[n("a",{href:u.url,target:"_blank",rel:"me noopener",class:"-mono-1 -uppercase"},d(p[u.network]||u.network),9,le)]))),128))])):i("",!0)],2)]),m(t(J),{articles:e.articles,count:e.articles.length,name:"Articles","show-count":!1,"full-list":!0,layout:"left","body-ref":t(g),"data-menu-theme":"light"},null,8,["articles","count","body-ref"]),e.preFooter?(a(),C(b,v({key:0},e.preFooter,{"hydrate-after":c.preFooter}),null,16,["hydrate-after"])):i("",!0),m(k,v(e.footer,{"hydrate-after":c.footer}),null,16,["hydrate-after"])]),_:1})],512)}}},ue=$(ce,[["__scopeId","data-v-d59b12b2"]]),ke={__name:"[slug]",async setup(e){let r,p;const f=H(),{slug:y}=f.params,c=L(null),{onEnter:g,onLeave:h}=W(),{data:s,error:l}=([r,p]=M(()=>N(K(y))),r=await r,p(),r);if(l.value)throw w({statusCode:l.value?.statusCode||500,statusMessage:l.value?.message||"An error occurred"});if(!s.value)throw w({statusCode:404,statusMessage:"Page not found"});return(b,k)=>t(s)?(a(),C(t(U),{key:0,ref_key:"page",ref:c,type:t(s).type,slug:t(s).metadata.slug,name:t(s).name,metadata:t(s).metadata,"transition-enter":t(g),"transition-leave":t(h)},{default:F(()=>[m(t(ue),q(Q(t(s))),null,16)]),_:1},8,["type","slug","name","metadata","transition-enter","transition-leave"])):i("",!0)}};export{ke as default};
//# sourceMappingURL=BUsx3izZ.js.map
