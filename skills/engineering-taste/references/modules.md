# Modules and interfaces

For designing or reshaping a module, or making code testable. The ideas come from John Ousterhout's _A Philosophy of Software Design_ and Michael Feathers' _Working Effectively with Legacy Code_.

An interface is everything a caller must know: types, call order, errors, required configuration and cost.

## Judge a module

- Hide much behind little. A module that is almost as hard to call as to rewrite earns nothing.
- Imagine deleting it. If the complexity goes away, it only passed calls along, so inline it. If the same logic comes back in several callers, keep it.
- Test through the interface that callers use. When a test has to reach past it, change the shape of the module.
- Make a dependency replaceable when two implementations exist. The production one and a test stand-in count.
- Keep replacements that only the module's own tests need out of its interface.

## Merge shallow modules

What the code depends on decides how to test the result:

| Depends on | Do |
| --- | --- |
| Computation or memory only | Merge, and test directly. |
| Something with a local stand-in, such as Postgres with PGlite | Merge, and run the tests against the stand-in. Callers never see it. |
| Your own service across a network | Keep the logic in one module and pass the transport in: HTTP in production, memory in tests. |
| Somebody else's service | Pass it in. Tests use a fake built from recorded behavior. |

Write tests at the new interface, then delete the old ones they replace. Say which ones went. A test that changes with every refactor is testing the inside.

## Design it twice

When many callers will depend on an interface, sketch two that differ in kind, such as the fewest entry points and the simplest common call. For each, show the signature, one real call, its errors and what it hides. Compare what a caller must learn and where the next change would land. Recommend one.
