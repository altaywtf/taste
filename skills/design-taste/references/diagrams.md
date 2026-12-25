# Diagrams

State the question a reader needs to answer before opening a visual reference. Try the simplest answer first, even a sentence. Choose a form for each question:

- **Can this caller reach that service?** Compare permissions in a matrix. Include conditions and distinguish a denial from an unknown.
- **Who connects to whom?** Map the links. Show a shared destination once so the reader can see what converges there.
- **What happens next?** Order events in time. Show handoffs when ownership changes. Use a state chart when retries or branches matter.
- **What belongs where?** Use a list for peers, a tree for nesting or a table for comparing attributes.

Use the system's names. Keep type, color meanings, spacing and density consistent across a set. Let each question determine the composition. A line should encode a relationship the reader needs to trace. A status mark needs an actual state.

Test with a real lookup or trace. Can the reader answer without a second version of the same facts? Remove the duplicate. Use Mermaid for diagrams in Markdown.

## Examples

**[One release, three questions](../assets/specimen.html#questions).** Compare who can publish in a permission matrix, trace the shared registry in a dependency map, and locate a failed handoff in a timeline. Each example also gives the shorter answer for a narrower question.

Use the specimen’s flowchart to trace a fallback and its state chart to see which transitions are possible.

**[Grok Build](https://grok.com/product/build) — parallel paths through shared layers.** The Projects diagram aligns peers so the reader can compare the same step across paths. When several paths share a destination, drawing that destination once makes the relationship clearer.

**[Deadbolt](https://deadbolt.pw/) — a network told in steps.** A group's label sits above its box. The direct path is solid and the fallback dotted. A short note with a leader line explains one case. A segmented progress bar steps through the story.
