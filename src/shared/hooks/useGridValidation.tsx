import React, { useRef } from 'react';
import { useMessage } from '@shared/hooks';
import realGridUtils from "@shared/realgrid/realGridUtils";


export const useGridValidation = () => {
  const { term } = useMessage();
  const logs: any[] = [];

  const setItemIndex = (error, itemIndex) => {
    var returnErrors = new Array(); 
    Object.entries(error).forEach(([e, log]: any) => {
      log['itemIndex'] = itemIndex;
      returnErrors.push(log);
    });
    return returnErrors;
  };

  const validateGrids = (
    gridValidate: Function,
    grids: Record<string, any>
  ) => {
    var rtnFlag = true;
    var errorCount = 0;
    
    //그리드 반복
    Object.entries(grids.current).forEach(([gridId, grid]: any) => {
      //오류 발생하는 그리드의 commit() : 리얼그리드에서 Uncaught 오류를 발생시킨다. 
      //commitEditor는 오류없이 편집을 종료시키지만 dataProvider에는 데이터가 반영되지 않는다.
      grid.commit();
      
      // 신규/수정(편집중 포함)이 발생한 itemIndex 배열을 리턴
      var itemIndexs = realGridUtils.getEditedItemIndexs(grid);

      //오류 창 타이틀
      var validTitle = (grid['data-validTitle'])? grid['data-validTitle']: document.querySelector(`[id="title"]`)?.textContent?.trim();
      var gridRequired = false;
      var gridCreatedRequired = false;
      
      //필수 입력 그리드
      if(grid['data-required']){
        var errors = new Array();
        var provider = grid.getDataSource();
        var states = ['none', 'updated', 'created'];
        if (provider.getRowStateCount(states) === 0) {
          logs.push({
            message: term('MSG_GRID_REQUIRE', { 0: validTitle}),
            validTitle: validTitle
          });
          gridRequired = true;
        }
      }

      //신규 등록 데이터 존재 여부 확인. 
      //주의 : 필수 입력 체크('data-required')와 같이 사용하지 않도록 한다. 이중 체크가 되므로... 
      if(grid['data-created-required']){
        var provider = grid.getDataSource();
        if (provider.getRowStateCount("created") === 0) {
          logs.push({
            message: term('MSG_GRID_CREATE_REQUIRE', { 0: validTitle}),
            validTitle: validTitle
          });
          gridCreatedRequired = true;
        }
      }

      // 필수입력 그리드이나 데이터가 없는 경우는 gridValidate를 태우지 않는다.
      if (!gridRequired && !gridCreatedRequired) {
        const refFromGrid = gridValidate(grid, itemIndexs, gridId).map(err => ({
          ...err,
          gridId,
          colName: grid.columnByName(err.column)?.header?.text || err.column,
          validTitle: grid['data-validTitle']
        }));
        logs.push(...refFromGrid);// = errors;
      }
      
      //오류 없으면 다음 grid
      if (logs.length === 0) {
        return { gridValid: rtnFlag, gridErrors: {gridErrors: logs}};//continue
      } else {
        rtnFlag = false;
        if(errorCount > 0){
          /* $("#_gridValidation").append('<br/>'); validation 모달 창에 줄 바꿈 제거..*/
        }
        errorCount++;
      }
    })

    return { gridValid: rtnFlag, gridErrors: {gridErrors: logs}};
  }

  return { validateGrids, setItemIndex };
};