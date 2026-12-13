---
type: Error Code
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/errors_and_warnings/warnings/ldap_filter_injection_warning/"}]
---

# LDAP filter injection warning

Message
: `Ensure the value used to build the <LDAP action> Filter is protected by using LdapFilterEncode(), to avoid LDAP injection vulnerabilities.`

Cause
: The **Filter** argument of the LDAP action (LDAP_Search, LDAP_Search_WithAuthenticationType, or LDAP_Login) might be unsafe.

This warning is shown when at least one part of the **Filter** expression is possibly unsafe on its own. A part is safe when it is one of the following:

* A hardcoded literal.
* A non-text value converted to text with a [data conversion function](../logic/builtinfunction-data-conversion.md), such as `IntegerToText()`.
* The output of the **LdapFilterEncode** action.

Recommendation
: If any part of your **Filter** argument isn't encoded yet, use the **LdapFilterEncode** action to encode it (also available in the Authentication extension). To encode the possibly unsafe parts (such as user input) from which you build the filter, pass those parts into the **SearchFilter** input parameter of **LdapFilterEncode**, then use the **EscapedSearchFilter** output to build the **Filter** argument of the LDAP action you are using. For example: `"(uid=" + LdapFilterEncode.EscapedSearchFilter + ")"`.

Keep the following in mind
:

    * Only encode the parts of the filter that are built dynamically. Static parts of the filter, such as a template configured by you or an administrator, don't need encoding.
    * Encode each value separately before you assemble the filter. Don't encode the complete filter, because that also encodes the structural characters of the LDAP filter and makes the filter invalid.
    * Encode each value only once. Encoding a value that has already been encoded changes it again and can corrupt the filter.
