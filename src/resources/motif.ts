// The site's visual motif: an RNA secondary structure drawn as an arc diagram.
// Each arc joins two paired bases, so the same picture reads as edges in a graph.
//
// Write the structure in dot-bracket notation: "(" and ")" are a base pair, "." is unpaired.
// Brackets must balance. The default is the cloverleaf of yeast tRNA-Phe (76 nt).
//
// TODO(Hakim): replace with a structure that means something to you.
export const MOTIF_STRUCTURE =
  "(((((((..((((........)))).(((((.......))))).....(((((.......))))))))))))....";
