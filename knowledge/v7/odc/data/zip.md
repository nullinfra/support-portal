---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/outsystems_language_and_elements/libraries/zip/"}]
---

# Zip

## Actions

| Action | Description |
| --- | --- |
| AddFile | Adds a file to a Zip. The Action CommitChanges must be called after adding all the files. |
| CommitChanges | Commits any changes made to a Zip in memory. If AddFile is used, this Action must be called before GetZipBinary or GetFiles. |
| CreateZip | Creates a memory representation of a Zip file and returns a handle that must be passed to the other Actions. |
| GetFiles | Returns a list of files and directories contained in a Zip file. |
| GetZipBinary | Returns the binary content of a Zip loaded in memory. |
| LoadZip | Loads a Zip file into memory and returns a handle that must be passed to other Actions. |
