import re

import utils.transport
import utils.session
with open("frontend/src/components/ui/Header.tsx", "r") as f:
    content = f.read()

# Replace the search link with the search input
old_search = """            <Link href="/search" className="nav-link" aria-label="Search">
              <Search size={18} />
            </Link>"""

# We're going to split the nav-desktop into two parts.
# 1. Close nav-desktop after navItems.map
# 2. Open a new div for the right side

# Let's find exactly where <nav className="nav-desktop"> starts
# and replace it with:
# <nav className="nav-desktop" style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>

content = content.replace('<nav className="nav-desktop">', '<nav className="nav-desktop" style={{ flex: 1, display: "flex", justifyContent: "center" }}>')

# Now replace the Search link with the closing of nav and opening of right-side div
new_search = """          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: 'auto' }} className="hidden lg:flex">
            <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.04)', borderRadius: '99px', padding: '6px 14px', border: '1px solid rgba(0,0,0,0.06)' }}>
              <input type="text" placeholder="Search..." style={{ background: 'transparent', border: 'none', outline: 'none', fontSize: '13px', width: '120px', transition: 'width 0.3s ease' }} onFocus={e => e.target.style.width = '180px'} onBlur={e => e.target.style.width = '120px'} />
              <Search size={16} style={{ color: '#6b7280', cursor: 'pointer', marginLeft: '4px' }} />
            </div>"""

content = content.replace(old_search, new_search)

# Finally, before <button className="mobile-toggle">, we need to close the right-side div.
# But wait, User Auth Area is inside the new right-side div.
# Let's find:
#             )}
#           </nav>
# 
#           <button

close_right_side = """            )}
          </div>"""

content = content.replace('            )}\n          </nav>', close_right_side)

with open("frontend/src/components/ui/Header.tsx", "w") as f:
    f.write(content)

print("Updated Header.tsx")
