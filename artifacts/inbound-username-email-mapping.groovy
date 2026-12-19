// midPoint Inbound Groovy Mappings (SimplifyHR -> midPoint User)
// Source: input (ri:firstname) + $projection/attributes/ri:lastname
// basic.norm() lowercases and strips diacritics (e.g., "Sophie Müller" -> "sophie.muller")

// 1. Target: name (username)
def first = basic.norm(input)
def last = basic.norm(lastname)
if (!first || !last) return null
return first + '.' + last

// 2. Target: emailAddress
def firstEmail = basic.norm(input)
def lastEmail = basic.norm(lastname)
if (!firstEmail || !lastEmail) return null
return firstEmail + '.' + lastEmail + '@simplifyiam.com'

// 3. Target: fullName
if (!input || !lastname) return null
return input + ' ' + lastname
