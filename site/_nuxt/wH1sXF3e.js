import{aY as d,x as y,y as _,z as f,aZ as h,a_ as A,J as $,Q as v,R as l,aj as w,u as t,f as C,w as x,h as b,T as P,b as k,d as S,U as j,V as B,W as M,X as R,r as V}from"./UwGxvy1U.js";import{A as q}from"./BISPdK1M.js";import"./Cns-pOtb.js";import"./qun1aHOI.js";import"./Co2Xcc8V.js";import"./Hnz7F_HP.js";import"./DGa5jraJ.js";import"./Dd50_UIs.js";import"./C-5W83fZ.js";import"./OlsHjMkz.js";import"./BJEAJO0A.js";import"./ByqG0coR.js";import"./DgS-Sv1f.js";import"./B4fzBJ8y.js";import"./BJHoYndF.js";import"./B6qrAInH.js";import"./BnIG6dEz.js";import"./ejPZM6Zk.js";import"./BmTXU7k_.js";import"./Bi6grtN8.js";const o=String.raw||((e,...r)=>{const s=e.length-1;return e.slice(0,s).reduce((n,c,i)=>n+c+r[i],"")+e[s]});function z(e){return o`*[_type == 'page.article' && metadata.slug.current == '${e}'][0].sections[0].category->slug.current`}function E(e){return o`
        *[_type == 'page.article' && metadata.slug.current == '${e}'][0]{
            "relatedArticles": sections[0].relatedArticles[]-> {
            "slug": metadata.slug.current,
            ...sections[0] {
                title,
                date,
                  "category": category -> {
    name,
    "slug": slug.current
  }
            }
         }
}.relatedArticles`}function F(e){return o`
    *[_type == 'page.article' && ${z(e)} in sections[].category->slug.current && metadata.slug.current != '${e}'] {
        "slug": metadata.slug.current,
        ...sections[0] {
            title,
            date,
              "category": category -> {
    name,
    "slug": slug.current
  }
        }
    }`}function N(e){return o`coalesce(${E(e)},${F(e)})`}function Q(e){return o`*[_type == 'page.article' && metadata.slug.current == "${e}"][0] {
    "type": _type,
    "category": sections[0].category->name, // for og image gen
    "metadata": metadata{
      ...${y()},
      "articleSchema": {
        "datePublished": coalesce(^.sections[0].date, ^._createdAt),
        "dateModified": ^._updatedAt,
        "author": ^.sections[0].author->{ name, "slug": slug.current },
        "category": ^.sections[0].category->name,
        "categorySlug": ^.sections[0].category->slug.current
      }
    },
    "footer":{...${_()}},
    "pre-footer": ${f("page.article")},
    "relevantArticles": ${N(e)},
    "sections": sections[] {
      _type,
      _type == 'header' => {${d}},
      _type == 'body' => {${h(A)}}
    }
  }
`}const ie={__name:"[slug]",async setup(e){let r,s;const n=$(),{slug:c}=n.params,i=Q(c),g=V(null),{onEnter:m,onLeave:p}=R(),{data:a,error:u}=([r,s]=v(()=>P(i)),r=await r,s(),r);if(u.value)throw l({statusCode:u.value?.statusCode||500,statusMessage:u.value?.message||"An error occurred"});if(!a.value)throw l({statusCode:404,statusMessage:"Page not found"});return w({script:[{src:"https://news.google.com/swg/js/v1/publisher.js",async:!0}]},{mode:"client"}),(T,H)=>t(a)?(k(),C(t(M),{key:0,ref_key:"page",ref:g,type:t(a).type,slug:t(a).metadata.slug,name:t(a).name,metadata:t(a).metadata,"transition-enter":t(m),"transition-leave":t(p)},{default:x(()=>[S(t(q),j(B(t(a))),null,16)]),_:1},8,["type","slug","name","metadata","transition-enter","transition-leave"])):b("",!0)}};export{ie as default};
//# sourceMappingURL=wH1sXF3e.js.map
