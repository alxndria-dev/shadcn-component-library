import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "component-library"

export function Default() {
  return (
    <NavigationMenu defaultValue="getting-started">
      <NavigationMenuList>
        <NavigationMenuItem value="getting-started">
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-72 gap-1 p-1">
              <li>
                <NavigationMenuLink href="#" className="flex-col items-start gap-1">
                  <span className="text-sm font-medium">Introduction</span>
                  <span className="text-xs text-muted-foreground">
                    Re-usable components built with Base UI and Tailwind CSS.
                  </span>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#" className="flex-col items-start gap-1">
                  <span className="text-sm font-medium">Installation</span>
                  <span className="text-xs text-muted-foreground">
                    How to install dependencies and structure your app.
                  </span>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#" className="flex-col items-start gap-1">
                  <span className="text-sm font-medium">Typography</span>
                  <span className="text-xs text-muted-foreground">
                    Styles for headings, paragraphs, and lists.
                  </span>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#">Docs</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#">Pricing</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

export function MultiColumn() {
  return (
    <NavigationMenu defaultValue="components">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="#">Home</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem value="components">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-96 grid-cols-2 gap-1 p-1">
              <li>
                <NavigationMenuLink href="#" className="flex-col items-start gap-1">
                  <span className="text-sm font-medium">Alert Dialog</span>
                  <span className="text-xs text-muted-foreground">
                    A modal confirming a destructive action.
                  </span>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#" className="flex-col items-start gap-1">
                  <span className="text-sm font-medium">Hover Card</span>
                  <span className="text-xs text-muted-foreground">
                    Preview content on link hover.
                  </span>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#" className="flex-col items-start gap-1">
                  <span className="text-sm font-medium">Progress</span>
                  <span className="text-xs text-muted-foreground">
                    Indicates the completion of a task.
                  </span>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#" className="flex-col items-start gap-1">
                  <span className="text-sm font-medium">Tooltip</span>
                  <span className="text-xs text-muted-foreground">
                    A short message on element hover.
                  </span>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" data-active="true">
            Docs
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
