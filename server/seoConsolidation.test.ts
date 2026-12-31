import { describe, expect, it } from "vitest";
import { destination, mergedNewsSlugs, permanentRedirect } from "./routes/consolidation";
import { editBody, publicArticle } from "./routes/editorial";
import { pageCopy } from "../shared/page-copy";

describe("canonical public paths", () => {
  it("keeps campaign attribution through one redirect, never changes a POST", () => {
    const path = "/cumbre-digital-2";
    const query = "?utm_source=prueba&x=uno%20dos&x=3";
    const req = {path,originalUrl:path+query,method:"GET"};
    const res = {redirect:(code:number,url:string) => [code,url]};
    expect(permanentRedirect(req as any,res as any,()=>{})).toEqual([301,"/cumbre-digital"+query]);
    expect(permanentRedirect({...req,method:"POST"} as any,res as any,()=>"next")).toBe("next");
    expect(destination("/cumbre-digital")).toBeUndefined();
    expect(destination("/membresia/")).toBe("/membresia");
    expect(destination("/membresia")).toBeUndefined();
    expect(destination("/inicio")).toBeUndefined();
  });
  it("points each historical article directly at a distinct, reviewed page", () => {
    expect(mergedNewsSlugs.length).toBe(5);
    for (const slug of mergedNewsSlugs) {
      const target = destination("/news/"+slug);
      expect(target).toMatch(/^\/news\//);
      expect(pageCopy(target)?.title).toBeTruthy();
      expect(destination(target)).toBeUndefined();
    }
  });
  it("leaves changed or unrelated CMS revisions untouched", () => {
    const row = {slug:"niveles-y-tipos-de-riesgo",title:"Ejemplo",content:"<p>Prueba</p>"};
    expect(publicArticle("blog",row)).toBe(row);
    expect(editBody("/blog/otra",row.content)).toEqual(row.content);
  });
});
