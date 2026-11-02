import copy,io,sys,zipfile,xml.etree.ElementTree as E,re,posixpath
ns={'s':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
E.register_namespace('',ns['s'])
data=sys.stdin.buffer.read();output=io.BytesIO()
with zipfile.ZipFile(io.BytesIO(data)) as src:
    wb=E.fromstring(src.read('xl/workbook.xml'))
    rels={r.get('Id'):r.get('Target') for r in E.fromstring(src.read('xl/_rels/workbook.xml.rels'))}
    parts={s.get('name'):rels[s.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id')] for s in wb.find('s:sheets',ns)}
    parts={k:v.lstrip('/') if v.startswith('/') else 'xl/'+v for k,v in parts.items()}
    changes={}
    # Artifact calculation does not implement HYPERLINK. Store native Excel links
    # with readable labels instead of exporting unsupported formula error cells.
    relns='http://schemas.openxmlformats.org/package/2006/relationships'
    office='http://schemas.openxmlformats.org/officeDocument/2006/relationships'
    for name,p in parts.items():
        sheet=E.fromstring(src.read(p));links=sheet.find('s:hyperlinks',ns)
        relpart=posixpath.dirname(p)+'/_rels/'+posixpath.basename(p)+'.rels'
        rs=E.fromstring(src.read(relpart)) if relpart in src.namelist() else E.Element('{'+relns+'}Relationships')
        count=0
        for cell in sheet.findall('.//s:sheetData/s:row/s:c',ns):
            f=cell.find('s:f',ns)
            if f is None or not (f.text or '').startswith('HYPERLINK('):continue
            match=re.fullmatch(r'HYPERLINK\("((?:[^"]|"")*)","((?:[^"]|"")*)"\)',f.text);assert match
            target,label=[s.replace('""','"') for s in match.groups()]
            if links is None:
                links=E.Element('{'+ns['s']+'}hyperlinks')
                # Place hyperlink list after validations, before print configuration.
                sheet.append(links)
            link=E.SubElement(links,'{'+ns['s']+'}hyperlink',ref=cell.get('r'),display=label)
            if target.startswith('#'):link.set('location',target[1:])
            else:
                count+=1;rid='readabilityLink'+str(count);assert not any(r.get('Id')==rid for r in rs)
                m=re.fullmatch(r'\[(.*?)\](.*)',target);assert m
                E.SubElement(rs,'{'+relns+'}Relationship',Id=rid,Type=office+'/hyperlink',Target=m[1]+'#'+m[2],TargetMode='External');link.set('{'+office+'}id',rid)
            for child in list(cell):cell.remove(child)
            cell.set('t','inlineStr');E.SubElement(E.SubElement(cell,'{'+ns['s']+'}is'),'{'+ns['s']+'}t').text=label
        if name=='产品决策概览':
            merges=sheet.find('s:mergeCells',ns)
            if merges is None:merges=E.SubElement(sheet,'{'+ns['s']+'}mergeCells')
            last=max(int(row.get('r')) for row in sheet.findall('s:sheetData/s:row',ns))
            ref=f'A{last}:H{last}'
            if not any(m.get('ref')==ref for m in merges):E.SubElement(merges,'{'+ns['s']+'}mergeCell',ref=ref)
            merges.set('count',str(len(merges)))
        # Keep the spreadsheet schema order, including existing merged ranges.
        order=['sheetPr','dimension','sheetViews','sheetFormatPr','cols','sheetData','sheetCalcPr','sheetProtection','protectedRanges','scenarios','autoFilter','sortState','dataConsolidate','customSheetViews','mergeCells','phoneticPr','conditionalFormatting','dataValidations','hyperlinks','printOptions','pageMargins','pageSetup','headerFooter','rowBreaks','colBreaks','customProperties','cellWatches','ignoredErrors','smartTags','drawing','legacyDrawing','legacyDrawingHF','picture','oleObjects','controls','webPublishItems','tableParts','extLst']
        sheet[:]=sorted(list(sheet),key=lambda e:order.index(e.tag.split('}')[-1]) if e.tag.split('}')[-1] in order else 999)
        changes[p]=E.tostring(sheet,encoding='utf-8',xml_declaration=True)
        if count:changes[relpart]=E.tostring(rs,encoding='utf-8',xml_declaration=True)
    for name,hidden in [('功能测试用例',{12,15,16}),('需求待确认',set(range(1,21))-{1,6,7,9,10,12,13,18,20})]:
        p=parts[name];sheet=E.fromstring(changes[p]);cols=sheet.find('s:cols',ns);assert cols is not None
        for col in cols:
            a,b=int(col.get('min')),int(col.get('max'));assert a==b
            col.set('hidden','1' if a in hidden else '0')
        changes[p]=E.tostring(sheet,encoding='utf-8',xml_declaration=True)
    with zipfile.ZipFile(output,'w') as dst:
        for info in src.infolist():dst.writestr(copy.copy(info),changes.get(info.filename,src.read(info.filename)))
        for part,bytes_ in changes.items():
            if part not in src.namelist():dst.writestr(part,bytes_)
sys.stdout.buffer.write(output.getvalue())
