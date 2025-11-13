export class ElementMonitor {
  private static instances: Map<string, ElementMonitor> = new Map<
    string,
    ElementMonitor
  >();
  private static intervalIDs: Map<string, NodeJS.Timeout> = new Map<
    string,
    NodeJS.Timeout
  >();
  private selector: string;
  private previousElements: Set<Element> = new Set();

  constructor(selector: string) {
    this.selector = selector;
    if (ElementMonitor.instances.has(selector)) {
      return ElementMonitor.instances.get(selector) as ElementMonitor;
    }
    ElementMonitor.instances.set(selector, this);
  }

  startMonitoring(
    callback: (added: Element[], removed: Element[]) => void,
    regex: any,
    interval: number = 2000
  ): void {
    if (ElementMonitor.intervalIDs.has(this.selector)) {
      clearInterval(
        ElementMonitor.intervalIDs.get(this.selector) as NodeJS.Timeout
      );
    }

    const intervalID = setInterval(() => {
      const currentElements = new Set<Element>(
        Array.from(document.querySelectorAll(this.selector))
      );
      const addedElements: Element[] = [];
      const removedElements: Element[] = [];

      currentElements.forEach((element) => {
        if (!this.previousElements.has(element)) {
          addedElements.push(element);
        }
      });

      this.previousElements.forEach((element) => {
        if (!currentElements.has(element)) {
          removedElements.push(element);
        }
      });

      this.previousElements = currentElements;

      if (addedElements.length > 0 || removedElements.length > 0) {
        const hasThatClass = (elements: Element[], regex: any): Element[] => {
          return elements.filter((element) =>
            Array.from(element.classList).some((className) =>
              regex.test(className)
            )
          );
        };

        if (regex) callback(hasThatClass(addedElements, regex), []);
        else callback(addedElements, removedElements);
      }
    }, interval);

    ElementMonitor.intervalIDs.set(this.selector, intervalID);
  }

  stopMonitoring(): void {
    if (ElementMonitor.intervalIDs.has(this.selector)) {
      clearInterval(
        ElementMonitor.intervalIDs.get(this.selector) as NodeJS.Timeout
      );
      ElementMonitor.intervalIDs.delete(this.selector);
    }
  }
}
