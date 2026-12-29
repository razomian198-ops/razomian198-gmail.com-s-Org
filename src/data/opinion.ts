export const OPINION_NOTICE =
  "This is FactInfoLive's own opinion. It is not a confirmed fact and it is not based on cited sources.";

/** An opinion piece that lists no sources gets the notice above instead of the "compiled from sources" note. */
export const isUnsourcedOpinion = (a: { type: string; content: string }): boolean =>
  a.type === 'opinion' && !/^#{2,4}\s*Sources\b/im.test(a.content);
